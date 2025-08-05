function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4
            			   bg-red-400 text-white'>
            
                <div className="container flex justify-between text-lg">
                    <span className="font-bold">FarmaGen</span>

                    <div className='flex gap-4 '>
                        <span>Categorias</span>
                        <span>Cadastrar Categoria</span>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar