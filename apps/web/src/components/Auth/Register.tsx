import {useState} from "react";

type Props = {isLogin: (value: boolean) => void}

export default function Register({isLogin}: Props) {
    const [login, setLogin] = useState<boolean>(true)

    const [email, setEmail] = useState<string>('')
    const [pass, setPass] = useState<string>('')
    const [confPass, setConfPass] = useState<string>('')

    const handleIsLogin = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault()
        setLogin(false)
        isLogin(false)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const data = {email,pass,confPass}
        console.log(data)
    }


    return (
        <div className='login-block'>
            <form className="login" onSubmit={handleSubmit}>
                <h1 className="login__title">Регестрація</h1>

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

                <label className="login__field">
                    <span className="login__label">Повтори пароль</span>
                    <input
                        onChange={ (e) => setConfPass(e.target.value)}
                        className="login__input" type="password" name="password" placeholder="••••••••"
                           autoComplete="current-password" required value={confPass}/>
                </label>

                <button
                    onClick={handleIsLogin}
                    className="login__button login__button--primary" type="button">Увійти</button>
                <button className="login__button login__button--outline" type="submit">Зареєструватися</button>
            </form>
        </div>
    )
}