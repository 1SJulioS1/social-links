import profile from "./assets/avatar-jessica.jpeg";
import { SocialButton } from "./components/SocialButton.jsx";
function App() {
  return (
    <>
      <main className="flex min-h-screen items-center justify-center bg-[hsl(0_0%_8%)] font-inter text-[14px] text-white">
        <article className="flex flex-col max-w-[500px]  bg-[hsl(0_0%_12%)] rounded-lg p-4 gap-5 items-center">
          <img
            src={profile}
            alt="Social Media Profile Photo"
            className="rounded-full size-24"
          />
          <div className="flex flex-col items-center gap-1">
            <h1 className="font-bold  text-[25px]">Jessica Randall</h1>
            <span className="text-[hsl(75_94%_57%)] font-semibold">
              London, United Kingdom
            </span>
          </div>
          <span className=" text-gray-300/90">
            "Front-end developer and avid reader."
          </span>
          <div className="flex flex-col items-center justify-center gap-4">
            <SocialButton name="Github" />
            <SocialButton name="Frontend Mentor" />
            <SocialButton name="Linkedin" />
            <SocialButton name="Twitter" />
            <SocialButton name="Instagram" />
          </div>
        </article>
      </main>
    </>
  );
}

export default App;
