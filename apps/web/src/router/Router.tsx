import {BrowserRouter, Routes, Route, Outlet} from 'react-router-dom';
import HomePage from "../pages/HomePage/HomePage.tsx";
import Header from "../components/Header/Header.tsx";
import Footer from "../components/Footer/Footer.tsx";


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
                </Route>
            </Routes>
        </BrowserRouter>
    )
}