import { createContext, useContext, useEffect, useState } from "react";

const FavouritesContext = createContext(null);

function save(){
  try{
    const saveLoad = localStorage.getItem("favourite");
    const parse = saveLoad ? JSON.parse(saveLoad) : [];
    return parse;
  }catch{
    return [];
  }
}



export function FavouritesProvide({children}) {
  const [favourite, setFavourite] = useState(save);
  // console.log(favourite);

  function toggleFavourite(product){
    setFavourite(prev => {
        const exist = prev.some(
          item => item.id === product.id
        );

        // console.log(exist);

        if(exist){
          return prev.filter(item => item.id !== product.id);
        }

        // console.log(product);
        return [...prev, product];
    })
  }

  function isFavourite(id){
    return favourite.some(item => item.id === id);
  }

  useEffect(() => {
    localStorage.setItem("favourite", JSON.stringify(favourite));
  }, [favourite]);

  return (
    <FavouritesContext.Provider value={{favourite, toggleFavourite, isFavourite}}>
      {children}
    </FavouritesContext.Provider>
  )
}

export function useFavourite(){
  const context = useContext(FavouritesContext);

  if(!context){
    throw new Error("useFavourites must be used inside FavouritesProvider")
  }

  return context;
}
