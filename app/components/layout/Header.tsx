import Image from "next/image";

export default function Header() {
    return (
        <div className="flex justify-between items-center px-10 py-1 z-1 shadow-md shadow-gray-300">
            <div className="flex items-center space-x-5">
                <Image className="object-contain" src="/logo.png" alt="Logo" width={55} height={55} />
                <Image className="object-contain" src="/coimbatore.png" alt="Logo" width={150} height={55} />
            </div>
            <div className="flex space-x-10">
                <div className="cursor-pointer">Home</div>
                <div className="cursor-pointer">About</div>
                <div className="cursor-pointer">Programs</div>
                <div className="cursor-pointer">Centers</div>
                <div className="cursor-pointer">News</div>
                <div className="cursor-pointer">Contact</div>
            </div>
        </div>
    )
}