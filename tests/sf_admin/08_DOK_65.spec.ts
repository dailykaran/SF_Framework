import { test, expect } from '../../src/fixtures/auth.fixtures';
import { Selectors } from '../../src/locators/selectors';
import { Asserts } from '../../src/test_data/constants/asserts';
import { Inputs } from '../../src/test_data/constants/inputs';

test.beforeEach('DOK-65: SF admin setup for connecting a project', async ({ adminRolePages }) => {
    await adminRolePages.myProjects.adminConnectProjects(Inputs.PROJECT_NAME.TNN01); 
});

test.afterEach('DOK-65: SF admin teardown for deleting a project', async ({ adminRolePages }) => {
    await adminRolePages.myProjects.adminNavigateSettings(Inputs.PROJECT_NAME.TNN01);
    await adminRolePages.settings.deleteProject(Inputs.PROJECT_NAME.TNN01);
});

test('DOK-65: SF-1891 Two verses are highlighted at the same time after a user opens the note dialog', 
    { 
        tag: ['@smoke'],
        annotation: { type: 'Issue', description: 'https://jira.example.com/SF-1891' },
    },
    async ({
  adminRolePages
}) => {
    await adminRolePages.myProjects.openProjects();
    await adminRolePages.myProjects.selectProject(Inputs.PROJECT_NAME.TNN01);
    await adminRolePages.editReview.navigateToEditReview();

    const book = Inputs.BOOKS.LUKE;
    const chapter1 = '1'
  
    await adminRolePages.editReview.selectBook(book);   
    await adminRolePages.editReview.selectChapter(chapter1);
    await adminRolePages.editReview.wait('minWait');

    await adminRolePages.editReview.wait('minWait');
    await adminRolePages.editReview.focusOnVerseBox(1);
    const highlight = await adminRolePages.editReview.findHighlightForVerse(1);
    await expect(highlight).toBeVisible();
    await expect(adminRolePages.editReview.getByClass(Selectors.EDIT_REVIEW.SF_Note)).toBeVisible();
    await adminRolePages.editReview.openNewSFNoteDialog(1);
    await adminRolePages.editReview.enterTextInSFNoteDialog('Test note for verse 1');
    expect((await adminRolePages.editReview.findSFNoteAdded(1)).isVisible()).toBeTruthy();

    await adminRolePages.editReview.navigateToNextChapter();
    await adminRolePages.editReview.wait('minWait');
    await adminRolePages.editReview.navigateToPreviousChapter();
    await adminRolePages.editReview.wait('minWait');
    
    await adminRolePages.editReview.focusOnVerseBox(1);
    await adminRolePages.editReview.openExistingSFNoteDialog(1);
    await adminRolePages.editReview.page.getByText('Close').click();

    await adminRolePages.editReview.focusOnVerseBox(3);
    const highlight2 = await adminRolePages.editReview.findHighlightForVerse(3);
    await expect(highlight2).toBeVisible();
    await expect(adminRolePages.editReview.getByClass(Selectors.EDIT_REVIEW.SF_Note)).toBeVisible();

    await expect(await adminRolePages.editReview.findHighlightForVerse(1)).not.toBeVisible();


    

    
});
