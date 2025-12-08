'use client'
import { SignIn } from "@/action/user"
import { LoginFormData, LoginSchema } from "@/schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

export default function useLoginForm() {
  
  // États locaux pour gérer l'interface utilisateur
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: ""
    },
    mode: "onChange"
  })

  // Fonction pour basculer la visibilité du mot de passe
  // Améliore l'expérience utilisateur, particulièrement sur mobile
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  // Fonction de gestion de la soumission du formulaire
  // Cette fonction orchestre tout le processus de connexion
  const onSubmit = async (result: LoginFormData) => {
    setIsLoading(true);
    try {
      // const { message, success } = await SignUp(result as RegisterFormData)
      const { message, success } = await SignIn(result as LoginFormData);
      if (!success) throw new Error(message);
      toast.success(message);
      router.refresh()
    } catch (e) {
      // Gestion des erreurs
      toast.error((e as Error).message);
      form.reset()
    } finally {
      setIsLoading(false);
    }
  };

  return {
    form,
    showPassword,
    setShowPassword,
    togglePasswordVisibility,
    isLoading,
    onSubmit
  }
}