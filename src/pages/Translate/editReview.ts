import {  type Page, BrowserContext, Locator, test, expect } from '@playwright/test';
import type winston from 'winston';

import { PlaywrightWrapper } from '../../base/base.page';
import {SmartWait} from '../../utils/waits/smart-wait';
import { Asserts } from '../../test_data/constants/asserts';
import { Selectors } from '../../locators/selectors';
import { BOOKS, getRandomReference, getRandomVerse, getReferenceForBook,} from '../../utils/data';

export class EditReviewPage extends PlaywrightWrapper {
  private readonly smartWait: SmartWait;

  constructor(page: Page, context: BrowserContext, logger: winston.Logger) {
    super(page, context, logger);
    this.smartWait = new SmartWait(this.page);
  }

  async open(projectName: string): Promise<void> {
    await test.step(`Open project: ${projectName}`, async () => {
      this.logger.info('Opening project step', { projectName });
      await this.loadPage(`${process.env.BASE_URL}projects`);
      await this.interactWithRole('button', projectName, 'click');
      await this.smartWait.waitForUrl(`**/${Asserts.EDIT_REVIEW.NAVIGATION_URL}/**`);
    });
  }

  async navigateToEditReview(): Promise<void> {
     await test.step('Navigate to Edit & review', async () => {
      this.logger.info('Navigating to edit and review step');
      await this.smartWait.waitForNetworkIdle();
      await this.interactWithElement('TEXT', 'Edit & review', 'click');
      await this.smartWait.waitForUrl(`**/${Asserts.EDIT_REVIEW.NAVIGATION_URL}/**`);
    });
  }

  async configureTranslatorSettings(): Promise<Locator> {
    const settingsButton = this.getByClass(Selectors.EDIT_REVIEW.CONFIG_SETTINGS_BUTTON);
    await test.step('Configure translator settings', async () => {
      this.logger.info('Configuring translator settings step');
      await this.smartWait.waitForNetworkIdle();
      await this.smartWait.waitForVisible(Selectors.EDIT_REVIEW.CONFIG_SETTINGS_BUTTON);
    });
    return settingsButton;
  }

  async avatarEditorReview(): Promise<void> {
    await test.step('Avatar editor review', async () => {
      this.logger.info('Avatar editor review step');
      await this.smartWait.waitForNetworkIdle();
      await this.getByClass(Selectors.EDIT_REVIEW.AVATAR_QUILL).click();
    });
  }

  async selectBook(bookName: string): Promise<void> {
    await test.step(`Select book: ${bookName}`, async () => {
      this.logger.info('Selecting book step', { bookName });
      await this.smartWait.waitForNetworkIdle();
      await this.getByClass(Selectors.EDIT_REVIEW.BOOK_SELECT).click();
      await this.getByClass(Selectors.EDIT_REVIEW.BOOK_LIST_BOX).filter({ hasText: bookName }).click();
      await this.smartWait.waitForNetworkIdle();
    });
  }

  async enterTextInEditor(chapter: string, verse: string, text: string): Promise<Locator> {
    return await test.step(`Enter text in editor: ${text}`, async () => {
      this.logger.info('Entering text in editor step', { chapter, verse, text });
      await this.smartWait.waitForNetworkIdle();
      await this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_SELECT).click();     
      await this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_LIST_BOX)
                .filter({ has: this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_LIST_BOX_TEXT)}).getByText(`${chapter.trim()}`, {exact: true })
                .click();

      const editor = this.getByClass(Selectors.EDIT_REVIEW.VERSE_SELECT).nth(Number(verse) - 1);
      await editor.clear();
      await editor.fill(text);
      await this.wait('minWait');
      await this.page.keyboard.press('Tab');
      await this.page.reload();
      await this.smartWait.waitForNetworkIdle();
      return editor;
    });
  }

  async enterTextInEditorForMultipleVerses_Old(chapter: string, verse: string): Promise<Locator> {
    return await test.step(`Enter text in multiple verses on editor:`, async () => {
      this.logger.info('Entering text in  multiple verses on editor step', { chapter, verse });
      await this.smartWait.waitForNetworkIdle();
      await this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_SELECT).click();     
      await this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_LIST_BOX)
                .filter({ has: this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_LIST_BOX_TEXT)}).getByText(`${chapter.trim()}`, {exact: true })
                .click();

      const startVerse = 2 
      verse = startVerse.toString();
      const endVerse = 5
      let editor: Locator;
      for (let i = startVerse; i <= endVerse; i++) {
        editor = this.getByClass(Selectors.EDIT_REVIEW.VERSE_SELECT).nth(i - 1);
        await editor.clear();
        await editor.fill(await this.getRandomVerseText());
        await this.wait('minWait');
        await this.page.keyboard.press('Tab');
        await this.smartWait.waitForNetworkIdle();
        await expect(editor).not.toBeEmpty();
      }
      await this.page.reload();
      await this.smartWait.waitForNetworkIdle();
      return editor!;
    });
  }

  async selectChapter(chapter: string): Promise<void> {
    return await test.step(`Select chapter: ${chapter}`, async () => {
      this.logger.info('Selecting chapter step', { chapter });
      await this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_SELECT).click();     
      await this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_LIST_BOX)
                .filter({ has: this.getByClass(Selectors.EDIT_REVIEW.CHAPTER_LIST_BOX_TEXT)}).getByText(`${chapter.trim()}`, {exact: true })
                .click();
    });
  }


  async enterTextInEditorForMultipleVerses(verse: string): Promise<{ verseLocator: string[]; inputVerseText: string[] }> {
    return await test.step(`Enter text in multiple verses on editor:`, async () => {
      this.logger.info('Entering text in  multiple verses on editor step', { verse });
      
      await this.smartWait.waitForNetworkIdle();
      await this.logger.info('Get a random verse number: ', { verse });
      const startVerse = 2;
      const endVerse = 5;
      let editor: Locator;
      const verseLocator: string[] = [];
      const inputVerseText: string[] = [];
      for (let i = startVerse; i <= endVerse; i++) {
        editor = this.getByClass(Selectors.EDIT_REVIEW.VERSE_SELECT).nth(i - 1);
        await editor.clear();
        const verseText = await this.getRandomVerseText();
        await editor.fill(verseText);
        inputVerseText.push(verseText);
        verseLocator.push(await editor.innerText());
        await this.wait('minWait');
        await this.page.keyboard.press('Tab');
        await this.smartWait.waitForNetworkIdle();
        await expect(editor).not.toBeEmpty();
      }
           
      return { verseLocator, inputVerseText };
    });
  }


  async getRandomVerseText(): Promise<string> {
    return await test.step('Get random verse text', async () => {
      this.logger.info('Getting random verse text step');
      const verse = getRandomVerse();
      return verse.text;
    });
  }

  async getReferenceForBookChapterVerse(bookName: string): Promise<string> {
    return await test.step('Get reference for book, chapter, and verse', async () => {
      this.logger.info('Getting reference for book, chapter, and verse step');
      const ref = getReferenceForBook(bookName);
      const data = {book: ref.book, chapter: ref.chapter, verse: ref.verse };
      return `${data.book}, ${data.chapter}, ${data.verse}`;
    });
  }

  async getVerseEditableLocator(): Promise<void> {
    return await test.step('Get locator for verse editable', async () => {
      this.logger.info('Getting locator for verse editable step');
      return await this.getByClass(Selectors.EDIT_REVIEW.VERSE_SELECT).first().click({ trial: true, timeout: 1000 });
    });
  }

  async focusOnVerseBox(verseIndex: number): Promise<void> {
    return await test.step('Focus on verse box', async () => {
      this.logger.info('Focusing on verse box step', { verseIndex });
      //const editor = await this.getByClass(Selectors.EDIT_REVIEW.VERSE_FOCUS).filter({ has: this.page.locator(`[data-segment="verse_2_${verseIndex}"]`)  });
      const editor = await this.getByClass(`[data-segment="verse_2_${verseIndex}"]`);
      await editor.click();
      await this.smartWait.waitForNetworkIdle();
    });
  }

  async findHighlightForVerse(verseIndex: number): Promise<Locator> {
    return await test.step('Find highlight for verse', async () => {
      this.logger.info('Finding highlight for verse step', { verseIndex });
      const highlight = await this.getByClass(Selectors.EDIT_REVIEW.VERSE_FOCUS).filter({ has: this.page.locator(`${Selectors.EDIT_REVIEW.VERSE_HIGHLIGHT}[data-segment="verse_2_${verseIndex}"]`) });
      return highlight;
    });
  }

  async openNewSFNoteDialog(verseIndex: number): Promise<void> {
    return await test.step('Open SF Note dialog for verse', async () => {
      this.logger.info('Opening SF Note dialog for verse step', { verseIndex });
      await this.getByClass(Selectors.EDIT_REVIEW.SF_Note).click();
      await this.smartWait.waitForNetworkIdle();
    });
  }

  async closeNewSFNoteDialog(verseIndex: number): Promise<void> {
    return await test.step('Close SF Note dialog for verse', async () => {
      this.logger.info('Closing SF Note dialog for verse step', { verseIndex });
      await this.getByClass(Selectors.EDIT_REVIEW.SF_NOTE_CLOSE_BUTTON).click();
      await this.smartWait.waitForNetworkIdle();
      await expect(this.page.getByRole('dialog')).toBeHidden();
    });
  } 

  async enterTextInSFNoteDialog(text: string): Promise<void> {
    return await test.step('Enter text in SF Note dialog', async () => {
      this.logger.info('Entering text in SF Note dialog step', { text });
      await this.getByClass(Selectors.EDIT_REVIEW.SF_NOTE_TEXTAREA).fill(text);
      await this.interactWithElement('TEXT', 'Save', 'click');
      await this.smartWait.waitForNetworkIdle();
      await expect(this.page.getByRole('dialog')).toBeHidden();
    });
  }

  async openExistingSFNoteDialog(verseIndex: number): Promise<void> {
    return await test.step('Open existing SF Note dialog for verse', async () => {
      this.logger.info('Opening existing SF Note dialog for verse step', { verseIndex });
      await this.getByClass(`[data-segment="verse_2_${verseIndex}"] ${Selectors.EDIT_REVIEW.SF_NOTE_ADDED}`).click();
      await this.smartWait.waitForNetworkIdle();
    });
  }

  async findSFNoteAdded(verseIndex: number): Promise<Locator> {
    return await test.step('Verify SF Note added for verse', async () => {
      this.logger.info('Verifying SF Note added for verse step', { verseIndex });
      const noteAdded = await this.getByClass(Selectors.EDIT_REVIEW.VERSE_SELECT).filter({ has: this.page.locator(`[data-segment="verse_2_${verseIndex}"] ${Selectors.EDIT_REVIEW.SF_NOTE_ADDED}`) });
      return noteAdded;
    });
  }

  async createMultipleSFNotes(verseNumberArray: number[], text: string): Promise<void> {
    return await test.step('Create multiple SF Notes for verses', async () => {
      this.logger.info('Creating multiple SF Notes for verses step', { verseNumberArray, text });
      //for (let i = 0; i < verseNumber; i++) {
      for (const item of verseNumberArray) { 
        //await this.page.keyboard.press('Tab');
        await this.focusOnVerseBox(item);
        await this.openNewSFNoteDialog(item);
        await this.enterTextInSFNoteDialog(text);
        await this.page.waitForTimeout(1000);
      }
    });
  }

  async navigateToNextChapter(): Promise<void> {
    return await test.step('Navigate to next chapter', async () => {
      this.logger.info('Navigating to next chapter step');
      await this.getByClass(Selectors.EDIT_REVIEW.NEXT_CHAPTER_BUTTON).click();
      await this.smartWait.waitForNetworkIdle();
    });
  }
  async navigateToPreviousChapter(): Promise<void> {
    return await test.step('Navigate to previous chapter', async () => {
      this.logger.info('Navigating to previous chapter step');
      await this.getByClass(Selectors.EDIT_REVIEW.PREVIOUS_CHAPTER_BUTTON).click();
      await this.smartWait.waitForNetworkIdle();
    });
  }
}
