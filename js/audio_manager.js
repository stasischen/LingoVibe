// audio_manager.js - Audio & Recording Management (v1.1.6 build3)

const AudioManager = {
    voices: [],
    currentRate: 0.9,
    navLoopMode: 'off',
    currentRepeatCount: 1,
    currentPlayCount: 0,
    autoPlayTimeout: null,
    selectedVoiceURI: localStorage.getItem('selectedVoiceURI') || null,

    toggleLoopMode: function () {
        if (this.navLoopMode === 'off') this.navLoopMode = 'one';
        else if (this.navLoopMode === 'one') this.navLoopMode = 'unit';
        else this.navLoopMode = 'off';
        return this.navLoopMode;
    },

    playSuccess: function () {
        // Web Audio API Beep
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
            osc.frequency.exponentialRampToValueAtTime(1046.5, ctx.currentTime + 0.1); // C6

            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + 0.3);
        } catch (e) {
            console.error("Audio Play Error:", e);
        }
    },

    playFailure: function () {
        // Web Audio API Low Beep
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'sine'; // or 'triangle' for harsher sound
            osc.frequency.setValueAtTime(200, ctx.currentTime); // Low freq
            osc.frequency.linearRampToValueAtTime(150, ctx.currentTime + 0.2); // Pitch down

            gain.gain.setValueAtTime(0.3, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start();
            osc.stop(ctx.currentTime + 0.2);
        } catch (e) {
            console.error("Audio Play Error:", e);
        }
    },

    // Recording State
    mediaRecorder: null,
    audioChunks: [],
    userAudioBlob: null,
    userAudioUrl: null,
    isRecording: false,
    shadowingState: 'idle', // idle, recording, review

    toggleShadowing: async function (onPlayEnd) {
        if (this.shadowingState === 'idle') {
            const success = await this.startRecording();
            if (success) this.shadowingState = 'recording';
        } else if (this.shadowingState === 'recording') {
            this.stopRecording();
            this.shadowingState = 'review';
            // Auto-play after 1 second
            setTimeout(() => {
                if (this.shadowingState === 'review') {
                    this.playUserAudio(onPlayEnd);
                }
            }, 1000);
        } else if (this.shadowingState === 'review') {
            this.playUserAudio(onPlayEnd);
            // State remains 'review' to allow re-playing
        }
        return this.shadowingState;
    },

    resetShadowing: function () {
        this.stopRecording();
        this.userAudioUrl = null;
        this.audioChunks = [];
        this.shadowingState = 'idle';
        return this.shadowingState;
    },

    init: function () {
        this.loadVoices();
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = this.loadVoices.bind(this);
        }
    },

    loadVoices: function () {
        this.voices = speechSynthesis.getVoices();
    },

    getKoreanVoices: function () {
        const langCode = (typeof appConfig !== 'undefined') ? appConfig.ttsCode : 'ko-KR';
        return this.voices.filter(v => v.lang === langCode || v.lang.startsWith(langCode.split('-')[0]));
    },

    setVoice: function (voiceURI) {
        this.selectedVoiceURI = voiceURI;
        localStorage.setItem('selectedVoiceURI', voiceURI);
    },

    checkVoiceAvailability: function () {
        return new Promise((resolve) => {
            let attempts = 0;
            const check = () => {
                this.voices = speechSynthesis.getVoices();
                const langCode = (typeof appConfig !== 'undefined') ? appConfig.ttsCode : 'ko-KR';
                const hasVoice = this.voices.some(v => v.lang === langCode || v.lang.startsWith(langCode.split('-')[0]));

                // Populate Debug Info
                if (typeof App !== 'undefined') {
                    App.ttsDebugInfo = `User Agent: ${navigator.userAgent}\n`;
                    App.ttsDebugInfo += `Platform: ${navigator.platform}\n`;
                    App.ttsDebugInfo += `Total Voices: ${this.voices.length}\n`;
                    App.ttsDebugInfo += `Korean Voices Found: ${hasVoice}\n`;
                    App.ttsDebugInfo += `Voices List:\n`;
                    this.voices.forEach(v => {
                        App.ttsDebugInfo += `- ${v.name} (${v.lang}) [${v.localService ? 'Local' : 'Network'}]\n`;
                    });
                }

                if (hasVoice) {
                    // Check for high quality using config
                    const hqKeywords = (typeof appConfig !== 'undefined' && appConfig.ui.tts.hqVoices) ? appConfig.ui.tts.hqVoices : [];
                    const highQuality = this.voices.some(v =>
                        (v.lang === langCode || v.lang.startsWith(langCode.split('-')[0])) &&
                        (
                            hqKeywords.some(keyword => v.name.includes(keyword)) ||
                            v.localService === false
                        )
                    );
                    resolve(highQuality ? 'OK' : 'LOW_QUALITY');
                } else {
                    if (attempts < 10) { // Try for ~1 second
                        attempts++;
                        setTimeout(check, 100);
                    } else {
                        resolve('MISSING');
                    }
                }
            };

            if (speechSynthesis.getVoices().length > 0) {
                check();
            } else {
                speechSynthesis.onvoiceschanged = check;
                // Fallback if event doesn't fire
                setTimeout(check, 500);
            }
        });
    },

    currentUtterance: null, // Prevent GC

    playText: function (textOrPath, isSentence = true, options = {}) {
        // [Refactor v1.2] Support file path from Schema (Section 6)

        let audioSrc = "";

        if (typeof textOrPath === 'string' && textOrPath.toLowerCase().endsWith('.mp3')) {
            // It's a file. Construct path.
            const lang = (typeof appConfig !== 'undefined' && appConfig.dataKeys && appConfig.dataKeys.target) ? appConfig.dataKeys.target : 'ko';
            audioSrc = `assets/audio/${lang}/${textOrPath}`;

            // Play File Logic
            if (this.currentAudio) {
                this.currentAudio.pause();
                this.currentAudio = null;
            }

            const audio = new Audio(audioSrc);
            this.currentAudio = audio;

            if (options.rate) audio.playbackRate = options.rate;

            audio.onended = () => {
                this.state = 'idle';
                if (options.onLoopNext) options.onLoopNext();
            };

            audio.onerror = (e) => {
                console.warn("Audio file not found, falling back to TTS:", audioSrc);
                const text = options.fallbackText || textOrPath;
                this.speak(text, options); // Fallback to TTS (reads text, not filename)
            };

            this.state = 'playing';
            audio.play().catch(e => console.error("Play error:", e));
            return;
        }

        // TTS Logic
        this.speak(textOrPath, options);
    },

    speak: function (text, options = {}) {
        speechSynthesis.cancel();
        const rate = options.rate || this.currentRate;
        const loopMode = options.loopMode || 'off';
        const count = options.count || 1;
        const utterance = new SpeechSynthesisUtterance(text);
        this.currentUtterance = utterance; // Store reference

        const langCode = (typeof appConfig !== 'undefined') ? appConfig.ttsCode : 'ko-KR';

        // Find voice
        let voice = null;
        const voices = this.getKoreanVoices();

        // 1. Try selected voice
        if (this.selectedVoiceURI) {
            voice = voices.find(v => v.voiceURI === this.selectedVoiceURI);
        }

        // 2. Fallback to best HQ voice
        if (!voice) {
            const hqKeywords = (typeof appConfig !== 'undefined' && appConfig.ui.tts.hqVoices) ? appConfig.ui.tts.hqVoices : [];
            voice = voices.find(v =>
                hqKeywords.some(keyword => v.name.includes(keyword)) ||
                v.localService === false
            );
        }

        // 3. Fallback to any Korean voice
        if (!voice && voices.length > 0) voice = voices[0];

        if (voice) utterance.voice = voice;
        utterance.lang = langCode;
        utterance.rate = rate;

        utterance.onend = () => {
            this.currentPlayCount++;
            if (this.currentPlayCount < count) {
                this.autoPlayTimeout = setTimeout(() => { this.speak(text, options); }, 500);
                return;
            }
            if (typeof options.onLoopNext === 'function') {
                this.autoPlayTimeout = setTimeout(options.onLoopNext, 500);
            }
        };
        speechSynthesis.speak(utterance);
    },

    stopPlayback: function () {
        speechSynthesis.cancel();
        if (this.currentAudio) {
            this.currentAudio.pause();
            this.currentAudio = null;
        }
        clearTimeout(this.autoPlayTimeout);
    },

    startRecording: async function () {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this.mediaRecorder = new MediaRecorder(stream);
            this.audioChunks = [];
            this.mediaRecorder.ondataavailable = event => this.audioChunks.push(event.data);
            this.mediaRecorder.onstop = () => {
                this.userAudioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
                this.userAudioUrl = URL.createObjectURL(this.userAudioBlob);
            };
            this.mediaRecorder.start();
            this.isRecording = true;
            return true;
        } catch (err) {
            console.error("Mic Error:", err);
            alert("Mic Error: " + err.message);
            return false;
        }
    },

    stopRecording: function (onStop) {
        if (this.mediaRecorder && this.isRecording) {
            // Store the callback to be invoked when onstop fires
            const originalOnStop = this.mediaRecorder.onstop;
            this.mediaRecorder.onstop = () => {
                this.userAudioBlob = new Blob(this.audioChunks, { type: 'audio/webm' });
                this.userAudioUrl = URL.createObjectURL(this.userAudioBlob);
                this.isRecording = false;

                // Call the callback with the blob if provided
                if (typeof onStop === 'function') {
                    onStop(this.userAudioBlob);
                }
            };
            this.mediaRecorder.stop();
        }
    },

    playUserAudio: function (onPlayEnd) {
        if (!this.userAudioUrl) return;
        const audio = new Audio(this.userAudioUrl);
        audio.onended = () => {
            if (onPlayEnd) onPlayEnd();
        };
        audio.play();
    }
};
