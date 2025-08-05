import ListaCategorias from "../../components/categorias/listacategorias/ListaCategorias"

function Home() {
    return (
        <>
            <div className="bg-red-900 flex justify-center">
                <div className='container grid grid-cols-2 text-white'>
                    <div className="flex flex-col gap-4 items-center justify-center py-4">
                        <h2 className='text-5xl font-bold'>
                            BellaFarma
                        </h2>
                        <p className='text-xl'>
                            Se até seu deploy precisa de sáude, imagina você!
                        </p>
                    </div>

                    <div className="flex justify-center ">
                        <img
                            src="https://ik.imagekit.io/vtdzeofuq/pngfarmacia.png?updatedAt=1754410562582"
                            alt="Imagem Página Home"
                            className='w-2/3'
                        />
                    </div>
                </div>
            </div>
            <ListaCategorias />
        </>
    )
}

export default Home