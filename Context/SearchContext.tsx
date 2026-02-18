"use client"

import { Search } from "lucide-react";
import { createContext, ReactNode, useContext, useState } from "react"

interface SearchContextType {

    searchValue: string;
    setSearchValue: (value: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider = ({children} : {children:ReactNode}) => {

    const [searchValue, setSearchValue ] = useState('');

    return (

        <SearchContext.Provider value={ {searchValue, setSearchValue}}>
            {children}
        </SearchContext.Provider>
    )

}

const useSearch = () => {

    const context = useContext(SearchContext);

    if(context === undefined){

        throw new Error("useSearch must be used within a SearchProvider")
    }
    return context;
}

export default useSearch;