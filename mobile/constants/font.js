import {useFonts} from 'expo-font';

export function font(){
    const[fontsloaded] = useFonts({
        'Brownie': require('../assets/fonts/BrownieStencil-8O8MJ.ttf'),
        'Cabal': require('../assets/fonts/Cabal-w5j3.ttf'),
        'CabalBold': require('../assets/fonts/CabalBold-78yP.ttf')
    }
    );
    if(!fontsloaded) return null;
    
}

 export const FONTS = {
    Brownie: 'Brownie',
    Cabal: 'Cabal',
    CabalBold: 'CabalBold'
};

export const fonts = FONTS;