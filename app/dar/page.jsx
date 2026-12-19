import SubsplashGivingForm from "@/components/sections/SubsplashGivingForm";

export const metadata = {
    title: "Dar | Bethel",
    description:
        "Apoya la misión de Bethel a través de tus diezmos y ofrendas.",
};

export default function GivingPage() {
    return (
        <main className="bg-[#FBF7EE] pt-36">
            <section className="py-16 md:py-24">
                <div className="site-container">
                    <div className="mx-auto max-w-3xl text-center">
                        <p className="text-sm font-semibold text-crimson">
                            Generosidad
                        </p>

                        <h1 className="mt-3 text-5xl text-ink md:text-7xl">
                            Dar a Bethel
                        </h1>

                        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-ink/70 md:text-lg">
                            Tus diezmos y ofrendas nos ayudan a continuar
                            compartiendo el Evangelio, sirviendo a nuestra
                            comunidad y fortaleciendo la obra de Dios.
                        </p>
                    </div>

                    <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl bg-white p-4 shadow-sm md:p-8">
                        <SubsplashGivingForm />
                    </div>

                    <p className="mt-6 text-center text-sm text-ink/60">
                        Si el formulario no aparece,{" "}
                        <a
                            href="https://iglesiabethelrva.subspla.sh/fy3q5gw"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-crimson underline"
                        >
                            ábrelo directamente en Subsplash
                        </a>
                        .
                    </p>
                </div>
            </section>
        </main>
    );
}