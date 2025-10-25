import AboutWidget from "./(components)/AboutWidget";
import GalleryWidget from "./(components)/GalleryWidget";

function page() {
  return (
    <main className="flex gap-1 mx-3 w-screen bg-[#202428] min-h-4/5 max-h-fit rounded-xl px-5 py-3">
      <div className="bg-gray-400 h-full w-1/2 rounded-xl max-md:hidden my-auto"></div>
      {/* ----------------------- */}
      <span className="w-full sm:w-fit rounded-xl mx-3 my-auto h-fit max-w-full md:max-w-3/5 lg:w-1/2 sm:gap-2">
        <AboutWidget/>
        <div className="w-5/6 bg-[#3e4246] h-0.5 mx-auto shadow-black shadow-xl my-4"></div>
        <GalleryWidget />
        <div className="w-5/6 bg-[#3e4246] h-0.5 mx-auto shadow-black shadow-xl my-4"></div>
      </span>
    </main>
  );
}

export default page;
