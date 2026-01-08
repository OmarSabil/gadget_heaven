import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const Error = () => {

    return (
        <div className="h-screen flex justify-center items-center px-16 py-64 md:p-40">
            <Helmet>
                <title>404 Error</title>
            </Helmet>
            <div className="border-2 lg:border-8 border-red-600 bg-red-100 w-fit h-fit p-10 md:px-32 flex flex-col justify-center items-center text-center">
                <h1 className="font-bold text-3xl md:text-5xl lg:text-7xl mx-auto text-red-600">!! ! Error ! !!</h1>
                <h3  className=" md:text-3xl font-bold md:font-semibold text-gray-500 my-2">404 Error Occured</h3>
                <h4 className="text-xs md:text-lg">The page you are looking for is not found</h4>
                <Link to='/' className="font-bold btn btn-sm lg:btn-md bg-red-600 text-white mt-10 hover:bg-red-50 hover:text-red-600 hover:border-red-600">Go Home</Link>
                

            </div>
        </div>
    );
};

export default Error;