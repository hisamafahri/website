import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <main className="bg-neutral-50 h-full min-h-screen pb-18 px-4">
      <section className="w-full max-w-xl mx-auto">
        <div className="py-8">
          <img
            src="https://files.hisam.dev/pictures/pp_01.jpeg"
            className="size-8 rounded"
          />
        </div>
        <h1 className="text-neutral-500 text-sm">Halo!</h1>
        <p className="text-neutral-800 text-sm">
          Hisam, here! Welcome to my spaces 👋
        </p>

        <h2 className="text-neutral-500 text-sm mt-8">Currently</h2>
        <div className="flex items-center justify-between mt-1">
          <a
            href="https://apipay.id"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
            target="_blank"
          >
            Apipay
          </a>
          <p className="text-neutral-500 text-sm text-right">
            Startup (w/ my friend)
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <a
            href="https://bunayaya.id"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
            target="_blank"
          >
            BUNAYAYA
          </a>
          <p className="text-neutral-500 text-sm text-right">
            Baby clothing store (w/ my wife)
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <a
            href="https://x.com/bytehaf"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
            target="_blank"
          >
            Bytehaf labs
          </a>
          <p className="text-neutral-500 text-sm text-right">
            My Software Company
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <a
            href="https://cakeauth.com"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
            target="_blank"
          >
            Cakeauth
          </a>
          <p className="text-neutral-500 text-sm text-right">
            Another startup (hiatus)
          </p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <a
            href="https://www.persolapac.com/"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
            target="_blank"
          >
            PERSOL
          </a>
          <p className="text-neutral-500 text-sm text-right">Regular 9-5 job</p>
        </div>

        <h2 className="text-neutral-500 text-sm mt-8">Connect</h2>
        <p className="text-neutral-800 text-sm">
          Feel free to reach me on{" "}
          <a
            href="mailto:iam@hisamafahri.com"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4"
          >
            email
          </a>{" "}
          (
          <a
            href="/pgp.txt"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4"
          >
            pgp
          </a>
          ),{" "}
          <a
            href="https://x.com/hisamafahri"
            target="_blank"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4"
          >
            X
          </a>
          ,{" "}
          <a
            href="https://github.com/hisamafahri"
            target="_blank"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4"
          >
            GitHub
          </a>
          , or even have a{" "}
          <a
            href="https://cal.com/hisam"
            target="_blank"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4"
          >
            chat with me
          </a>
          .
        </p>

        <h2 className="text-neutral-500 text-sm mt-8">Journals</h2>
        <div className="flex items-center justify-between mt-1">
          <Link
            to="/journals/2025-07-14"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Really, How to Find Things to do?
          </Link>
          <p className="text-neutral-500 text-sm text-right">Jul 2025</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2026-11-22"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Software Engineering Will Remain
          </Link>
          <p className="text-neutral-500 text-sm text-right">Jul 2025</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2025-06-05"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            The Elves Way
          </Link>
          <p className="text-neutral-500 text-sm text-right">Jun 2025</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2025-02-26"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            A Stupid Guide on UI Design for Engineers
          </Link>
          <p className="text-neutral-500 text-sm text-right">Feb 2025</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2025-02-10"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            AI-less
          </Link>
          <p className="text-neutral-500 text-sm text-right">Feb 2025</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-07-27"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            It's Hard to Strategize
          </Link>
          <p className="text-neutral-500 text-sm text-right">Jul 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-07-06"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Start Things from Scratch
          </Link>
          <p className="text-neutral-500 text-sm text-right">Jul 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-06-17"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Over-documenting
          </Link>
          <p className="text-neutral-500 text-sm text-right">Jun 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-04-28"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            A Letter to a New Joiner
          </Link>
          <p className="text-neutral-500 text-sm text-right">Apr 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-03-30"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Learning to code? Don't do this!
          </Link>
          <p className="text-neutral-500 text-sm text-right">Mar 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-03-12"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Don't Miss the Understanding Part
          </Link>
          <p className="text-neutral-500 text-sm text-right">Mar 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-02-21"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Dear, Go Developers...
          </Link>
          <p className="text-neutral-500 text-sm text-right">Feb 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-02-17"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Can You Afford Your Ideal Engineering Culture?
          </Link>
          <p className="text-neutral-500 text-sm text-right">Feb 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-02-08"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            A Maintainable Codebase Starts with an Opinionated Codebase
          </Link>
          <p className="text-neutral-500 text-sm text-right">Feb 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-02-02"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            A Weird Tricks that Prompts Me to Be More Productive
          </Link>
          <p className="text-neutral-500 text-sm text-right">Feb 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2024-01-05"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            On Finding My Writing Styles
          </Link>
          <p className="text-neutral-500 text-sm text-right">Jan 2024</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2023-09-23"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Team Allocation. A Confusing Task
          </Link>
          <p className="text-neutral-500 text-sm text-right">Sep 2023</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2023-08-24"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            The Case Against Specialists (and Generalists)
          </Link>
          <p className="text-neutral-500 text-sm text-right">Aug 2023</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2023-04-24"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Rule #0 for Product Managers
          </Link>
          <p className="text-neutral-500 text-sm text-right">Apr 2023</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2023-03-12"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Building a Product? Always Strive for the 'Right' Execution
          </Link>
          <p className="text-neutral-500 text-sm text-right">Mar 2023</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2023-02-20"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Personalised Development Environment
          </Link>
          <p className="text-neutral-500 text-sm text-right">Feb 2023</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2023-02-03"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Declared vs Inferred Types, a Debate of the Century
          </Link>
          <p className="text-neutral-500 text-sm text-right">Feb 2023</p>
        </div>
        <div className="flex items-center justify-between mt-2">
          <Link
            to="/journals/2023-01-29"
            className="underline decoration-neutral-300 hover:decoration-neutral-800 underline-offset-4 text-sm"
          >
            Hello, world!
          </Link>
          <p className="text-neutral-500 text-sm text-right">Jan 2023</p>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
