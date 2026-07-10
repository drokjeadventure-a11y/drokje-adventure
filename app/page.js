"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [selectedGallery, setSelectedGallery] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  return (
    <main className="bg-white text-gray-900">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              width={50}
              height={50}
              alt="Drok-Je Adventure Logo"
            />

            <h1 className="text-white font-bold text-xl">
              Drok-Je Adventure
            </h1>
          </div>


          <div className="hidden md:flex gap-8 text-white">
            <a href="#">Home</a>
            <a href="#gear">Gear</a>
            <a href="#trek">Trek</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>

        </div>
      </nav>



      {/* HERO SECTION */}
      <section
        className="h-screen bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
          "linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.65)), url('/mountain.jpg')"
        }}
      >

        <div className="max-w-7xl mx-auto px-6 text-white">

          <Image
            src="/logo.png"
            width={150}
            height={150}
            alt="Drok-Je Adventure Logo"
            className="mb-6"
          />


          <h2 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
            Explore Nepal.
         <br/>
             Gear Up For Adventure.
          </h2>


          <p className="mt-6 text-xl max-w-xl">
            Reliable outdoor gear and unforgettable
            Himalayan adventures from Nepal.
          </p>


          <div className="mt-8 flex gap-4">

          <a
          href="#gear"
          className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
          Explore Gear
          </a>


            <a
            href="#contact"
            className="border border-white px-8 py-3 rounded-full hover:bg-white hover:text-black transition"
            >
            Book Trek
            </a>

          </div>

        </div>

      </section>





      {/* WHY CHOOSE US */}
      <section className="py-20 px-6">

        <h2 className="text-4xl font-bold text-center">
          Why Choose Drok-Je Adventure?
        </h2>


        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-12">


          {[
            "Nepal weather-friendly outdoor products",
            "Affordable and reliable adventure gears",
            "Professional trekking support"
          ].map((item)=>(

            <div
            key={item}
            className="p-8 rounded-2xl shadow-lg text-center"
            >

              <h3 className="font-semibold text-lg">
                ✓ {item}
              </h3>

            </div>

          ))}


        </div>

      </section>






      {/* OUTDOOR GEAR */}
      <section id="gear" className="bg-gray-100 py-20 px-6">

  <h2 className="text-4xl font-bold text-center">
    Outdoor Gear
  </h2>


  <div className="max-w-6xl mx-auto mt-12 grid md:grid-cols-3 gap-8">

    {[
      {
        name: "Trekking Shoes",
        image: "/products/shoes.jpg"
      },
      {
        name: "Outdoor Jackets",
        image: "/products/jacket.jpg"
      },
      {
        name: "Hiking Backpacks",
        image: "/products/backpack.jpg"
      },
      {
        name: "Camping Gear",
        image: "/products/camping.jpg"
      },
      {
        name: "Adventure Accessories",
        image: "/products/accessories.jpg"
      }
    ].map((item) => (

      <div
        key={item.name}
        className="bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition"
      >

        <img
          src={item.image}
          alt={item.name}
          className="w-full h-56 object-cover"
        />


        <div className="p-6">

          <h3 className="text-xl font-bold">
            {item.name}
          </h3>


          <a
            href="https://wa.me/9779705395897"
            className="inline-block mt-4 underline"
          >
            Contact Order
          </a>


        </div>

      </div>

    ))}

  </div>

</section>





      {/* TREKKING */}
      <section id="trek" className="py-20 px-6">

<h2 className="text-4xl font-bold text-center">
Explore Nepal Himalayas
</h2>


<div className="max-w-6xl mx-auto mt-12 grid md:grid-cols-3 gap-8">


{[
{
name:"Everest Base Camp Trek",
image:"/treks/everest.jpg",
text:"Experience the world's highest mountain region."
},

{
name:"Annapurna Trek",
image:"/treks/annapurna.jpg",
text:"Beautiful trails, villages and Himalayan views."
},

{
name:"Langtang Valley Trek",
image:"/treks/langtang.jpg",
text:"A peaceful Himalayan adventure near Kathmandu."
}

].map((trek)=>(


<div
key={trek.name}
className="bg-white rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition"
>


<img
src={trek.image}
alt={trek.name}
className="w-full h-60 object-cover"
/>


<div className="p-6">

<h3 className="text-xl font-bold">
{trek.name}
</h3>


<p className="mt-3 text-gray-600">
{trek.text}
</p>


<a
href="https://wa.me/9779705395897"
className="inline-block mt-5 underline"
>
Book This Trek
</a>


</div>


</div>


))}


</div>


</section>


{/* GALLERY */}
<section id="gallery" className="py-20 bg-gray-100">
  <div className="max-w-7xl mx-auto px-6">

    <h2 className="text-4xl font-bold text-center mb-4">
      Adventure Gallery
    </h2>

    <p className="text-center text-gray-600 mb-12">
      Memories from our trekking adventures across Nepal.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

      {[
        {
          name: "Annapurna Base Camp",
          images: [
            "/gallery/abc1.jpeg",
            "/gallery/abc2.jpeg",
            "/gallery/abc3.jpeg",
            "/gallery/abc4.jpeg"
          ]
        },
        {
          name: "Tilicho Lake",
          images: [
            "/gallery/tilicho1.jpg",
            "/gallery/tilicho2.jpg",
            "/gallery/tilicho3.jpg",
            "/gallery/tilicho4.jpg",
            "/gallery/tilicho5.jpg"
          ]
        },
        {
          name: "Mardi Himal",
          images: [
            "/gallery/mardi1.jpeg",
            "/gallery/mardi2.jpeg",
            "/gallery/mardi3.jpeg",
            "/gallery/mardi4.jpeg",
            "/gallery/mardi5.jpeg",
            "/gallery/mardi6.jpeg",
            "/gallery/mardi7.jpeg"
          ]
        },
        {
          name: "Poon Hill",
          images: [
            "/gallery/poonhill1.jpeg",
            "/gallery/poonhill2.jpeg",
            "/gallery/poonhill3.jpeg"
          ]
        },
        {
          name: "Thorongla Pass",
          images: [
            "/gallery/thoronglapass1.jpeg",
            "/gallery/thoronglapass2.jpeg",
            "/gallery/thoronglapass3.jpeg",
            "/gallery/thoronglapass4.jpeg"
          ]
        },
      ].map((item, index) => (
        <div
          key={index}
          onClick={() => {
          setSelectedGallery(item);
          setCurrentImage(0);
        }}
        className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:scale-105 transition duration-300"
      >
          <img
            src={item.images[0]}
            alt={item.name}
            className="w-full h-72 object-cover rounded-t-xl"
          />
        

          <div className="p-5">
            <h3 className="text-xl font-semibold">
              {item.name}
            </h3>
            
            <p>{item.images.length} Photos</p>

          </div>
        </div>
      ))}

    </div>

  </div>
</section>



      {/* CONTACT */}
      <section
id="contact"
className="bg-black text-white py-20 px-6 text-center"
>

<h2 className="text-4xl font-bold">
Start Your Adventure
</h2>


<p className="mt-6">
Drok-Je Adventure
</p>


<p>
Takshar Complex, Amarpath, Butwal
</p>


<p>
📞 +977-9705395897
</p>
<a
href="mailto:drokje.adventure@gmail.com"
className="block mt-2 underline"
>
📧 drokje.adventure@gmail.com
</a>

<div className="mt-8 flex justify-center gap-6">


<a
href="https://www.facebook.com/profile.php?id=61580662953608"
target="_blank"
className="underline"
>
Facebook
</a>


<a
href="https://www.instagram.com/drokje.adventure"
target="_blank"
className="underline"
>
Instagram
</a>


</div>


</section>
        <a
        href="https://wa.me/9779705395897"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg font-semibold"
        >
        WhatsApp
        </a>

        {selectedGallery && (
  <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">

    {/* Close Button */}
    <button
      onClick={() => setSelectedGallery(null)}
      className="absolute top-5 right-5 text-white text-5xl"
    >
      ×
    </button>

    {/* Previous */}
    <button
      onClick={() =>
        setCurrentImage((currentImage - 1 + selectedGallery.image.length) % selectedGallery.image.length)
      }
      className="absolute left-5 text-white text-5xl"
    >
      ❮
    </button>

    {/* Image */}
    <div className="text-center">

      <Image
        src={selectedGallery.images[currentImage]}
        alt={selectedGallery.name}
        width={1000}
        height={700}
        className="rounded-xl max-h-[80vh] object-contain"
      />

      <h2 className="text-white text-3xl mt-6 font-bold">
        {selectedGallery.name}
      </h2>

      <p className="text-gray-300 mt-2">
        {currentImage + 1} / {selectedGallery.images.length}
      </p>

    </div>

    {/* Next */}
    <button
      onClick={() =>
        setCurrentImage((currentImage + 1) % selectedGallery.images.length)
      }
      className="absolute right-5 text-white text-5xl"
    >
      ❯
    </button>

  </div>
)}

    </main>
  );
}