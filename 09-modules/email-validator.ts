import { Validator } from "./Validator";

export class EmailValidator implements Validator {
  public isValid(value: string): boolean {
    return value.includes("@") && value.includes(".");
  }
}
