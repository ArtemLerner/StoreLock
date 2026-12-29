import {BrowserRouter, Routes, Route, Outlet} from 'react-router-dom';
import HomePage from "../pages/HomePage/HomePage.tsx";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";
import AuthPage from "../pages/AuthPage/AuthPage.tsx";
import CartPage from "../pages/CartPage/CartPage.tsx";
import Error404 from "../pages/Error404Page/Error404.tsx";


const Layout = () => {
    return (
        <>
            <Header/>
            <main>
                <Outlet/>
            </main>
            <Footer/>
        </>
    )
}


export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout/>}>
                    <Route index element={<HomePage/>}/>
                    <Route path={"/auth"} element={<AuthPage/>}/>
                    <Route path={"/cart"} element={<CartPage/>}/>
                    <Route path={"/*"} element={<Error404/>}/>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}