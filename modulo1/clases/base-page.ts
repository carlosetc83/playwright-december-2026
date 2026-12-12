export class BasePage{
    //Visibilidad
    protected _baseUrl: string;
    private _timeout: number = 30_000;

    constructor(baseUrl: string){
        this._baseUrl = baseUrl;
    }

    // getter y setter
    get baseUrl():string{
        return this._baseUrl;
    }

    get timeout(): number {
        return this._timeout;
    }

    set timeout(timeValue: number){
        if(timeValue < 0){
            console.log("Error: tomeout cant be negative. keeping previuos value")
        }
        this._timeout = timeValue;
        console.log(`Tomeout set to: ${timeValue}ms`);
    }

    navigate(path:string): void{
        console.log(`Navigating to: ${this._baseUrl}${path}`);
    }

    waitForLoad(): void{
        console.log(`Waiting up to : ${this._timeout}ms for the page to load...`);
        }

}

/* const basePageDemo = new BasePage("https://omnipizza-frontend.onrender.com");
console.log(`BaseUrl (getter): ${basePageDemo.timeout}`);
basePageDemo.navigate("/checkout");
basePageDemo.waitForLoad(); */

