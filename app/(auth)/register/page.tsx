import { SignUp } from "@/action/user";
import { RegisterFormData } from "@/schema";

export default async function pageRegister() {

  const ADMIN: RegisterFormData = {
    name: "dasilva",
    email: "dasilvawil218@gmail.com",
    password: "admin@241"
  }

  const { message, success } = await SignUp(ADMIN)

  console.log({ message, success });


  return (
    <div>
      Enter
    </div>
  );

}