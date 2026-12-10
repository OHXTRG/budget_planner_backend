export class CustomError extends Error{
    code : number;

    constructor(code : number , message : string){
        super();
        this.code = code ;
        this.message = message;    
    }
}


const createCustomError = (code: number , message: string)=>{
    return new CustomError(code , message);
}

export default createCustomError;