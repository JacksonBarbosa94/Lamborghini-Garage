import React from "react";
import { CarModel } from "./props";
import { fetchGetCarData } from "../../apis/getCar";

export const loadCarData = async (
    id:number,
    setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>  
) => {
    try {
        const response = await fetchGetCarData(id);
        if(response){
             setCarData(response);
        }
       
       setCarData(response || null); 
    } catch (error) {
        console.error('Erro ao carregar os dados do carro:', error);
    }
}


export const handlePreviousItem = async (carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    try {
        if(carData){
            const previousId = carData.id - 1;
            if(previousId >= 1){ // Supondo que os IDs começam em 1
                const response = await fetchGetCarData(previousId);
                setCarData(response || null);
            }
        }
        // Lógica para navegar para o item anterior
        console.log('Navegar para o item anterior');
    } catch (error) {
        console.error('Erro ao navegar para o item anterior:', error);
    }
};

export const handleNextItem = async (carData: CarModel | null, setCarData: React.Dispatch<React.SetStateAction<CarModel | null>>) => {
    try {
        if(carData){
            const nextId = carData.id + 1;
            if(nextId <= 10){ // Supondo que existem 10 itens
                const response = await fetchGetCarData(nextId); 
                setCarData(response || null);
            }
        }
        // Lógica para navegar para o próximo item
        console.log('Navegar para o próximo item');
    } catch (error) {
        console.error('Erro ao navegar para o próximo item:', error);
    }
};