import { expect, Locator, Page } from '@playwright/test';
  
export class BugsForm {

    public page: Page;
    public form: Locator;
    public firstNameInput: Locator;
    public firstNameLabel: Locator;
    public lastNameInput: Locator;
    public lastNameLabel: Locator;
    public phoneNumberInput: Locator
    public phoneNumberLabel: Locator;
    public countryDropdown: Locator;
    public countryLabel: Locator;
    public emailInput: Locator;
    public emailLabel: Locator;
    public passwordInput: Locator;
    public passwordLabel: Locator;
    public termsCheckbox: Locator;
    public registerButton: Locator;
    public succcessMessageLocator: Locator;
    public firstNameResultLocator: Locator;
    public lastNameResultLocator: Locator;
    public phoneNumberResultLocator: Locator;
    public countryResultLocator: Locator;
    public emailResultLocator: Locator;
    public termsResultLocator: Locator;
    public registerButtonLocator: Locator;
    public passwordErrorLocator: Locator;
    public emailErrorLocator: Locator;
    public phoneNumberErrorLocator: Locator;
    public lastNameErrorLocator: Locator;



    constructor(page: Page) { 
        this.page = page;
        this.form= page.locator('form');
        this.firstNameInput = page.getByRole('textbox', { name: 'First Name' });
        this.firstNameLabel= page.getByText('First Name')
        this.lastNameInput = page.getByRole('textbox', { name: 'Last Name* Phone nunber*' });
        this.lastNameLabel= page.getByText('Last Name*');
        this.phoneNumberInput = page.getByRole('textbox', { name: 'Enter phone number' });
        this.phoneNumberLabel= page.getByText('Phone number*');
        this.countryDropdown = page.locator('#countries_dropdown_menu');
        this.countryLabel= page.getByText('Country', { exact: true })
        this.emailInput = page.getByRole('textbox', { name: 'Enter email' });
        this.emailLabel = page.locator('label[for="exampleInputEmail1"]');
        this.passwordInput = page.getByRole('textbox', { name: 'Password' });
        this.passwordLabel= page.getByText('Password*')
        this.termsCheckbox = page.getByText('I agree with the terms and');
        this.registerButton = page.getByRole('button', { name: 'Register' });
        this.succcessMessageLocator = page.getByText('Successfully registered the');
        this.firstNameResultLocator = page.locator('#resultFn').getByText('First Name:');
        this.lastNameResultLocator = page.locator('#resultLn').getByText('Last Name:');
        this.phoneNumberResultLocator = page.locator('#resultPhone').getByText('Phone Number:');
        this.countryResultLocator = page.locator('#country').getByText('Country:');
        this.emailResultLocator = page.locator('#resultEmail').getByText('Email:');
        this.passwordErrorLocator = page.locator('#message').getByText('The password should contain between [6,20] characters!');
        this.phoneNumberErrorLocator = page.getByText('The phone number should');
        
    }
}
   
 
