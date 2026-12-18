import { EmailValidator } from "./email-validator";

const validator = new EmailValidator();
console.log(validator.isValid("test@example.com"));
console.log(validator.isValid("invalid-email"));
