import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { Products } from "../components/products"

export const HomePageLayout = () => {
    return(
        <div>
            <Header/>
            <Products/>
            <Footer/>
        </div>
    )
}