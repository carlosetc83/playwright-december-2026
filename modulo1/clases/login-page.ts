import { convertProcessSignalToExitCode } from "node:util";
import  {BasePage} from "./base-page";

export class LoginPage extends BasePage{

    private usernameInput: string = "@username";
    private passwordInput: string = "@password";
    private submitButton: string = ".login-btn";

    constructor(baseUrl:string){
        super(baseUrl)
    }

    enterCredentials(username: string, password: string):void{
        console.log(`Typing "${username}" in ${this.usernameInput}`);
        console.log(`Typing "${password}" in ${this.passwordInput}`);
    }

    clickLogin():void{
        console.log(`Clicking on ${this.submitButton}`);
    }

    performLogin(username: string, password: string){
        this.navigate("/login");
        this.waitForLoad();
        this.enterCredentials(username, password);
        this.clickLogin();
        console.log("Login action completed!");

    }
}

const loginPageDemo = new LoginPage("https:omnipizza-frontend.onrender.com");
loginPageDemo.performLogin("admin", "Test123!");
