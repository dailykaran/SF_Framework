export const Selectors = {
  // Global layout
  LANDING: {
    LOGO: 'img[alt*="QA"]',
    FOOTER:    'footer',
    PROFILES:  '#profile a',
    LANGUAGE_SELECT: 'selectLanguage',
    LANGUAGE_SELECT_CLASS: 'select',
    ARABIC_LANGUAGE_LABEL: 'العربية'
  },

  // Edit & Review
  EDIT_REVIEW: {
    CONFIG_SETTINGS_BUTTON: '#settings-btn',
    AVATAR_QUILL: '.app-avatar-container app-avatar',
    BOOK_SELECT: '#book-select',
    BOOK_LIST_BOX: '.mat-mdc-select-panel mat-option',

    CHAPTER_SELECT: '#chapter-select',
    CHAPTER_LIST_BOX: 'mat-option',
    CHAPTER_LIST_BOX_TEXT: 'span.mdc-list-item__primary-text',
    VERSE_SELECT: '#target-text-area usx-para-contents usx-segment',
    VERSE_FOCUS: '#target-text-area usx-para-contents',
    VERSE_NOT_EDITABLE: '#target-text-area div.ql-editor',
    VERSE_HIGHLIGHT: '.highlight-segment',

    NEXT_CHAPTER_BUTTON: 'app-book-chapter-chooser [data-test-id="next-chapter"]',
    PREVIOUS_CHAPTER_BUTTON: 'app-book-chapter-chooser [data-test-id="previous-chapter"]',
    SF_Note: 'button.insert-note-fab',
    SF_Note_DIALOG: 'mat-dialog-container h1 .note-thread-icon',
    SF_NOTE_DIALOG_CONTENT: 'mat-dialog-container .content',
    SF_NOTE_TEXTAREA: 'mat-form-field textarea.mat-mdc-input-element',
    SF_NOTE_ADDED: 'display-text-anchor',
    SF_NOTE_CLOSE_BUTTON: 'mat-dialog-actions button.close-button'
  },

  // Synchronization page
  SYNCHRONIZATION: {
    CANCEL_BUTTON: 'btn-cancel-sync',
    CANCEL_MESSAGE: 'sync-failure-support-message',
  },

  SNACK_BAR:{
    MESSAGE: 'simple-snack-bar',
  },

  OFFLINE_DOM: {
    SYNC_OFFLINE_MESSAGE: 'offline-text',
    SETTINGS_OFFLINE_MESSAGE: 'offline-text',
  },

  // My Projects page
  MY_PROJECTS: {
    UNCONNECTED_PROJECT: 'div.user-unconnected-project',
    CONNECT_SUBMIT_BUTTON: '#connect-submit-button',
    CONNECT_PROGRESS: 'mat-progress-bar.progress-bar',
    AVATAR: 'avatarId',
    LOGOUT: 'log-out-link',
  },
  SETTINGS: {
    DANGER_ZONE: 'app-settings h2',
    DELETE_THIS_PROJECT_BUTTON: 'delete-btn',
    DELETE_DIALOG: 'mat-dialog-container',
  },

  // Manage Questions page
  MANAGE_QUESTIONS: {
    CHOOSE_BOOK_HEADER: '#bookPane h1',
    CHOOSE_CHAPTER_HEADER: '#chapterPane h1',
    CHOOSE_VERSE_HEADER: '#versePane h1',
    START_REFERENCE: 'scripture-start',
    START_REFERENCE_DOWN_ARROW: '.mat-mdc-form-field-icon-suffix button',
    END_REFERENCE: 'scripture-end',
    END_REFERENCE_DOWN_ARROW: '.mat-mdc-form-field-icon-suffix button',

    CHOOSE_END_VERSE_HEADER: '#rangeEndPane div',

    QUESTION_TEXTAREA: 'textarea',
    QUESTION_SAVE_ANSWER_BUTTON: 'question-save-btn',

    QUESTION_BOOK_ROW: '#text-with-questions-list .mat-expansion-indicator svg',
    QUESTION_CHAPTER_ROW: '#text-with-questions-list .mat-expansion-panel-content-wrapper .mat-expansion-indicator svg',
    QUESTION_CONTENT_ROW: '#text-with-questions-list span.overflow-ellipsis',

    NEW_QUESTION_HEADER: '.dialog-container h1',
    QUESTION_QUILL_EDITOR: '.ql-editor usx-segment',
    QUESTION_QUILL_EDITOR_VERSE_HIGHLIGHT: 'highlight-segment',
  },

  // Questions and Answers page
  QUESTIONS_AND_ANSWERS: {
    QUESTION_SELECT_WITH_TEXT: '#questions-panel div.question-text',
    QUESTION_HIGHLIGHT: 'usx-segment.question-segment.highlight-segment',
    
  },

  // Banner messages
  BANNER: {
    NO_CHAPTER_PERMISSION_MESSAGE: '#target-text-area .notice-content',
    SHARE_DIALOG: '.configurations app-notice .notice-content',
  },

  SHARE_DIALOG: {
    SHARE: 'share-btn',
    SHARE_TITLE: 'mat-dialog-container h1 span',
    INVITATION_ROLE: '.configuration-invitation-role div a',
    LINK_TYPE: '.configuration-link-type div a',
    LINK_EXPIRES: '.configuration-option transloco+a',
    LINK_LOCALIZATION: '.configuration-option .empty-field+a',
    CHANGE_LINK_BUTTON: 'mat-selection-list mat-list-option',
    COPY_LINK_BUTTON: '.mdc-dialog__actions #copy-btn',
    CLOSE_BUTTON: 'mat-dialog-container h1 button'
  },

  JOIN_PAGE: {
    USER_NAME_INPUT: 'input.mat-mdc-input-element',
    JOINED_PROJECT_NAME: 'mat-toolbar-row .project-name',
  }

} as const;