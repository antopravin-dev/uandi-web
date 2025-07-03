
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-700 text-white p-8">
      <div className="max-w-7xl mx-auto flex justify-between flex-wrap">
        <div className="w-full sm:w-1/2 lg:w-1/4 mb-4">
          <Image src="/logo-white.png" alt="Logo" width={75} height={75} />
          
        </div>

        <div className="w-full sm:w-1/2 lg:w-1/4 mb-4">
          <h4 className="font-bold mb-2 text-green-300 font-xl uppercase">About Us</h4>
          <ul>
            <li>Teaching Program</li>
            <li>Community</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="w-full sm:w-1/2 lg:w-1/4 mb-4">
          <h4 className="font-bold mb-2 text-green-300 font-xl uppercase">Our Centes</h4>
          <ul>
            <li>Mount Carmel 1</li>
            <li>Mount Carmel 2</li>
            <li>Mariyalaya</li>
            <li>Don Bosco</li>
            <li>Opeh Hands</li>
          </ul>
        </div>

        {/* Section 4 */}
        <div className="w-full sm:w-1/2 lg:w-1/4 mb-4">
          <h4 className="font-bold mb-2 text-green-300 font-xl uppercase">Get in touch</h4>
          <ul>
            <li>9876543210</li>
            <li>samyuha@uandi.org.in</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
