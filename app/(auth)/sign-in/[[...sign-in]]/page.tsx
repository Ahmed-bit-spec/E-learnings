import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <section className="bg-white">
      <div className="lg:grid lg:min-h-screen lg:grid-cols-12">
        
        {/* LEFT SIDE: Image with Centered Content */}
        <aside className="relative block h-64 lg:col-span-5 lg:h-full xl:col-span-6">
          <img
            alt="E-learning"
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1742&q=80"
            className="absolute inset-0 h-full w-full object-cover"
          />
          
          {/* Centered Overlay with 0.3 Black Background */}
          <div className="absolute inset-0 flex flex-col items-center justify-end bg-black/30 p-12 text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              Welcome to Ahmed <br/> E-Learning Platform
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-white text-lg font-medium">
              Start your journey today and master new skills with our expert-led courses.
            </p>
          </div>
        </aside>

        {/* RIGHT SIDE: Clerk Sign In */}
        <main className="flex items-center justify-center px-8 py-8 sm:px-12 lg:col-span-7 lg:px-16 lg:py-12 xl:col-span-6">
          <div className="w-full max-w-md">
            <SignIn 
                path="/sign-in"
                routing="path"
                appearance={{
                    elements: {
                        formButtonPrimary: 'bg-blue-600 hover:bg-blue-700 text-sm normal-case',
                        card: 'shadow-none border-none' 
                    }
                }}
            />
          </div>
        </main>

      </div>
    </section>
  )
}