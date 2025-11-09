import { test, expect } from '@playwright/test';
import { BugsForm } from '../page-objects/BugsForm';


test.describe('Bugs Form Tests', () => {
  let bugsForm: BugsForm;
    test.beforeEach(async ({ page }) => {
        bugsForm = new BugsForm(page);
        await page.goto('https://qa-practice.netlify.app/bugs-form');
    });

    test('Verify Error Message when the mandatory text field Last Name is not captured', async ({page}) => {
        //await bugsForm.lastNameInput.fill('TestLastName');
        await bugsForm.phoneNumberInput.fill('0113333333');
        await bugsForm.emailInput.fill('test@test.com');
        await bugsForm.passwordInput.fill('validPassword123');
        await bugsForm.registerButton.click();
        await expect(bugsForm.succcessMessageLocator).not.toBeVisible();
    }); 
    test('Verify Error Message when the mandatory text field Email address is not captured', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('0113333333');
        //await bugsForm.emailInput.fill('test@test.com');
        await bugsForm.passwordInput.fill('validPassword123');
        await bugsForm.registerButton.click();
        await expect(bugsForm.succcessMessageLocator).not.toBeVisible();
    }); 
    test('Verify Success Message when the mandatory text field Password equal to 20 characters', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('0113333333');
        await bugsForm.emailInput.fill('test@test.com');
        //20 characters in password field fails
        await bugsForm.passwordInput.fill('valid111111111111111');
        //19 characters in password field passes
        //await bugsForm.passwordInput.fill('valid11111111111111');
        await bugsForm.registerButton.click();
        await expect(bugsForm.succcessMessageLocator).toBeVisible();
    }); 
    test('Verify Label Name is correct for Phone Number i.e no incorrect spelling mistake', async ({page}) => {
        await expect(page.getByLabel('Phone number*')).toBeVisible();
    }); 
    test('Verify I agree checkbox is clickable', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('0113333333');
        await bugsForm.emailInput.fill('test@test.com');
        await bugsForm.passwordInput.fill('valid1111111111111111');
        await bugsForm.termsCheckbox.isDisabled();
        expect(await bugsForm.termsCheckbox.isDisabled()).toBeFalsy();
        await bugsForm.termsCheckbox.click();
        await bugsForm.registerButton.click();
    });
    test('Verify the Password field is of type=password and the text should be hidden', async ({page}) => {
        await bugsForm.passwordInput.evaluate((element) => {
            return element.getAttribute('type');
        }).then((type) => {
            expect(type).toBe('password');
        });
    });
    test('Verify that the Email text must be in valid email format', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('0113333333');
        await bugsForm.emailInput.fill('invalidEmail'); //invalid email
        await bugsForm.passwordInput.fill('valid11111111');
        await bugsForm.registerButton.click();
        await expect(bugsForm.succcessMessageLocator).not.toBeVisible();
    });
    test('Verify that the Phone Number field does not accept characters i.e it accepts only numbers', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('invalidPho'); //invalid phone number
        await bugsForm.emailInput.fill('test@test.com'); //invalid email
        await bugsForm.passwordInput.fill('valid11111111');
        await bugsForm.registerButton.click();
        await expect(bugsForm.succcessMessageLocator).not.toBeVisible();
    });
    test('Verify that the Note is displayed at the bottom of the form', async ({page}) => {
        
        const form = bugsForm.form;
        const lastChild = await form.locator('> *').last();
        const textContent = await lastChild.textContent();
        expect(textContent?.trim()).toBe('Note: All the fields marked with * are mandatory');
        
    });
    test('Verify the placeholder text in the Email address label matches the label name', async ({page}) => {
         
        const emailLabel = await bugsForm.emailLabel.textContent(); 
        const emailPlaceHolder = await bugsForm.emailInput.getAttribute('placeholder');
        console.log('Label Text:', emailLabel);
        console.log('Placeholder:', emailPlaceHolder);
        expect(emailPlaceHolder?.toLowerCase()).toContain(emailLabel?.trim().toLowerCase());

    });
    test('Verify the placeholder text in the Password label has the Enter prompt', async ({page}) => {
         
        const passwordLabel = await bugsForm.passwordLabel.textContent();
        const passwordPlaceHolder = await bugsForm.passwordInput.getAttribute('placeholder');
        console.log('Label Text:', passwordLabel);
        console.log('Placeholder:', passwordPlaceHolder);
        expect(`Enter ${passwordPlaceHolder?.toLowerCase()}`).toContain(passwordLabel?.trim().toLowerCase());

    });
    test('Verify that the Country dropdown value is captured as empty by default i.e without user selection', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('0113333333');
        await bugsForm.emailInput.fill('test@test.com');
        await bugsForm.passwordInput.fill('valid11111111');
        await bugsForm.registerButton.click();
        await expect(bugsForm.succcessMessageLocator).toBeVisible();
        await expect(bugsForm.countryResultLocator).not.toContainText('Country: Select a country');
    });
    test('Verify that the Last Name is captured correctly in the confirmation message', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('0113333333');
        await bugsForm.emailInput.fill('test@test.com');
        await bugsForm.passwordInput.fill('valid11111111');
        await bugsForm.registerButton.click();
        await expect(bugsForm.succcessMessageLocator).toBeVisible();
        await expect(bugsForm.lastNameResultLocator).toContainText('Last Name: LastNameTest');
    });
    test('Verify that the Phone Number is captured correctly in the confirmation message', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('0113333334');
        await bugsForm.emailInput.fill('test@test.com');
        await bugsForm.passwordInput.fill('valid11111111');
        await bugsForm.registerButton.click();
        await expect(bugsForm.succcessMessageLocator).toBeVisible();
        await expect(bugsForm.phoneNumberResultLocator).toContainText('Phone Number: 0113333334');
    });
     test('Verify that the Password help message contains the Password keyword in full', async ({page}) => {
        await expect(page.locator('#pwHelp')).toContainText('Password length validation: [6,20] characters');
    });
       


});
test.describe('Passed Form Tests', () => {
  let bugsForm: BugsForm;
    test.beforeEach(async ({ page }) => {
        bugsForm = new BugsForm(page);
        await page.goto('https://qa-practice.netlify.app/bugs-form');
    });
    
    test('Verify Error Message when the mandatory text field Password is less than 6 characters', async ({page}) => {
        await bugsForm.lastNameInput.fill('LastNameTest');
        await bugsForm.phoneNumberInput.fill('0113333333');
        await bugsForm.emailInput.fill('test@test.com');
        await bugsForm.passwordInput.fill('valid');
        await bugsForm.registerButton.click();
        await expect(bugsForm.passwordErrorLocator).toBeVisible();
    });
});
