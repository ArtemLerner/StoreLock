import {useState} from "react";

type Props = {isRegister: (value: boolean) => void}

export default function Login({isRegister}: Props) {

    const [register, setRegister] = useState<boolean>(false)

    const [email, setEmail] = useState<string>('')
    const [pass, setPass] = useState<string>('')

    const handleIsRegister = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        setRegister(true)
        isRegister(true)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const data = {email,pass}
        console.log(data)
    }

    return (
        <div className='login-block'>
            <form className="login" onSubmit={handleSubmit}>
                <h1 className="login__title">Вхід</h1>

                <label className="login__field">
                    <span className="login__label">Email</span>
                    <input
                        onChange={ (e) => setEmail(e.target.value)}
                        className="login__input" type="email" name="email" placeholder="you@example.com"
                           autoComplete="email" required value={email}/>
                </label>

                <label className="login__field">
                    <span className="login__label">Пароль</span>
                    <input
                        onChange={ (e) => setPass(e.target.value)}
                        className="login__input" type="password" name="password" placeholder="••••••••"
                           autoComplete="current-password" required value={pass}/>
                </label>

                <button className="login__button login__button--primary" type="submit">Увійти</button>
                <button
                    onClick={handleIsRegister}
                    className="login__button login__button--outline" type="button">Зареєструватися</button>
            </form>
        </div>
    )
}