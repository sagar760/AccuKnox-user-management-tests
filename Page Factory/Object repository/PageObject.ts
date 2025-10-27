export class PageObject {
    Username = `//input[@name='username']`
    Password = `//input[@name='password']`
    LoginButton = `//button[@class='oxd-button oxd-button--medium oxd-button--main orangehrm-login-button']`
    Breadcrumb = `//h6[@class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-level']`
    AddButton = `//div[@class='orangehrm-header-container'] //button`
    EmployeeName = `//div[@class='oxd-autocomplete-text-input oxd-autocomplete-text-input--active'] //input`
    ActiveEmployeeName = `//div[@class='oxd-autocomplete-text-input oxd-autocomplete-text-input--focus'] //input`
    AddEmployeeButton = `//li[@class='oxd-topbar-body-nav-tab'] //a[text()='Add Employee']`
    AddEmployeeSaveButton = `//button[@class='oxd-button oxd-button--medium oxd-button--secondary orangehrm-left-space']`
    UserInputField = `//input[@class='oxd-input oxd-input--focus']`
    UpdatedUserInputField = `//input[@class='oxd-input oxd-input--focus oxd-input--error']`
    SuccessToolTipmessage = `//div[@id='oxd-toaster_1'] //p[text()='Success']`
    DeleteButton = `//button[@class='oxd-button oxd-button--medium oxd-button--label-danger orangehrm-button-margin']`
}