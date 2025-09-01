/* eslint-disable react/prop-types */
const Header = ({ setDarkMode }) => {
    return (
        <header id="header" className="bg-white dark:bg-black shadow-lg flex justify-between items-center px-[60px] py-4 duration-150">
            <div className="flex items-center gap-[70px]">
                <h1 className="font-bold text-[26px] dark:text-white">Tarefas</h1>
                <input
                    onKeyUp={() => { }}
                    type="text"
                    placeholder="Pesquisar"
                    className="bg-black/5 w-[500px] h-[46px] rounded pl-4 dark:bg-white/5 dark:placeholder-white/50 dark:text-white"
                />
            </div>
            <i
                className="bx bx-moon duration-150 dark:hidden!"
                onClick={() => setDarkMode(true)}
            ></i>
            <i
                className="bx bx-sun text-white duration-150 hidden! dark:block!"
                onClick={() => setDarkMode(false)}
            ></i>
        </header>
    );
}

export default Header;