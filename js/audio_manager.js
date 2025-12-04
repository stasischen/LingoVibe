// audio_manager.js - Audio & Recording Management (v1.1.4F)

const AudioManager = {
    voices: [],
    currentRate: 0.9,
    navLoopMode: 'off',
    currentRepeatCount: 1,
    currentPlayCount: 0,
    autoPlayTimeout: null,

    toggleLoopMode: function () {
        if (this.navLoopMode === 'off') this.navLoopMode = 'one';
        else if (this.navLoopMode === 'one') this.navLoopMode = 'unit';
        else this.navLoopMode = 'off';
        return this.navLoopMode;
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

    currentUtterance: null, // Prevent GC

    playText: function (text, isSentence, options = {}) {
        speechSynthesis.cancel();
        const rate = options.rate || this.currentRate;
        const loopMode = options.loopMode || 'off';
        const count = options.count || 1;
        const utterance = new SpeechSynthesisUtterance(text);
        this.currentUtterance = utterance; // Store reference

        const langCode = (typeof appConfig !== 'undefined') ? appConfig.ttsCode : 'ko-KR';
        const voice = this.voices.find(v => v.lang === langCode) || this.voices.find(v => v.lang.startsWith(langCode.split('-')[0]));
        if (voice) utterance.voice = voice;
        utterance.lang = langCode;
        utterance.rate = rate;

        if (isSentence) {
            utterance.onend = () => {
                this.currentPlayCount++;
                if (this.currentPlayCount < count) {
                    this.autoPlayTimeout = setTimeout(() => { this.playText(text, true, options); }, 500);
                    return;
                }
                if (loopMode !== 'off' && typeof options.onLoopNext === 'function') {
                    this.autoPlayTimeout = setTimeout(options.onLoopNext, 1500);
                }
            };
        }
        speechSynthesis.speak(utterance);
    },

    stopPlayback: function () {
        speechSynthesis.cancel();
        clearTimeout(this.autoPlayTimeout);
    },

    // Recording Methods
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

    stopRecording: function () {
        if (this.mediaRecorder && this.isRecording) {
            this.mediaRecorder.stop();
            this.isRecording = false;
        }
    },
};
