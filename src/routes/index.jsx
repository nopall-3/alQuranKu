    import { createBrowserRouter } from "react-router-dom"; 
    import App from "../App";
    import Template from "../template";
    import DetailSurah from "../pages/DetailSurah";

    export const router = createBrowserRouter([
        {
            path: "/",
            element: <Template/>,
            children: [
                {
                    path: "/", element: <App /> 
                },
                {
                    path: "/surah/:SurahId", element: <DetailSurah/>
                }
            
            ]

        }
    ])