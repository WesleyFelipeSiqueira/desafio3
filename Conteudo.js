// Dentro da function Conteudo()
let ArrayPaises = ["Brasil", "Japão", "Itália"];
let ArrayBandeiras = ["https://link1.png", "https://link2.png", "https://link3.png"];
let ArrayHabitantes = ["214 Mi", "125 Mi", "59 Mi"];
let ArrayPIB = ["1.6 Tri", "4.9 Tri", "2.1 Tri"];

// No seu loop FOR:
for (let i = 0; i < ArrayPaises.length; i++) {
    itemConteudo = (
        <>
            {itemConteudo}
            <Item 
                nomePais={ArrayPaises[i]}
                bandeira={ArrayBandeiras[i]}
                habitantes={ArrayHabitantes[i]}
                pib={ArrayPIB[i]}
                corFundo={ArrayCoresFundo[i]}
                corFonte={ArrayCoresFonte[i]}
            />
        </>
    );
}