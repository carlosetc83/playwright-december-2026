//Arrow function o anonimas
export const isSuccessCode = (code: number): boolean => code >= 200 && code < 300;

console.log(`200 is success: ${isSuccessCode(200)}`);

const getStatusMessgae = (code:number): string => {
    if(code >= 200 && code < 300){
        return "Success";
    }

    if (code >= 400 && code < 500){
        return "Client Error";
    }

    if (code >= 500){
        return "Server Error";
    }
    
    return "Other Status";
}


console.log(getStatusMessgae(404));
console.log(getStatusMessgae(505));
console.log(getStatusMessgae(1));