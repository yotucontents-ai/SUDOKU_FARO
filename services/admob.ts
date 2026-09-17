
import { AdMob, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';
import { Capacitor } from '@capacitor/core';

// ID del Banner proporcionado en tu captura
const BANNER_AD_ID = 'ca-app-pub-4998323270040815/1454625421'; 
// ID de Prueba de Google para Videos Bonificados (cámbialo por el tuyo propio cuando crees uno en AdMob)
const REWARD_AD_ID_TEST = 'ca-app-pub-3940256099942544/5224354917'; 

export const initializeAdMob = async () => {
    if (!Capacitor.isNativePlatform()) return;
    
    try {
        await AdMob.initialize({
            requestTrackingAuthorization: true,
            // Importante: 'true' muestra anuncios de prueba (seguro para desarrollo).
            // Cambia a 'false' o quítalo SOLO cuando subas la app a la tienda.
            initializeForTesting: true, 
        });
    } catch (error) {
        console.error('AdMob initialization failed:', error);
    }
};

export const showBanner = async () => {
    if (!Capacitor.isNativePlatform()) return;

    try {
        await AdMob.showBanner({
            adId: BANNER_AD_ID,
            adSize: BannerAdSize.ADAPTIVE_BANNER,
            position: BannerAdPosition.BOTTOM_CENTER,
            margin: 0,
            isTesting: true // Mantenlo en true mientras desarrollas para evitar baneos
        });
    } catch (error) {
        console.error('Show banner failed:', error);
    }
};

export const hideBanner = async () => {
    if (!Capacitor.isNativePlatform()) return;
    try {
        await AdMob.hideBanner();
    } catch (error) {
        console.error('Hide banner failed:', error);
    }
};

export const showRewardedAd = async (onReward: () => void, onClosed: () => void) => {
    // Fallback para web: simular anuncio
    if (!Capacitor.isNativePlatform()) {
        console.log('Simulating Ad on Web');
        setTimeout(() => {
            onReward();
            onClosed();
        }, 2000);
        return;
    }

    try {
        await AdMob.prepareRewardVideoAd({
            adId: REWARD_AD_ID_TEST,
            isTesting: true
        });

        let earnedReward = false;

        const rewardListener = await AdMob.addListener('onRewardVideoReward', () => {
            earnedReward = true;
        });

        const dismissListener = await AdMob.addListener('onRewardVideoDismissed', () => {
            if (earnedReward) {
                onReward();
            }
            rewardListener.remove();
            dismissListener.remove();
            onClosed();
        });

        await AdMob.showRewardVideoAd();
    } catch (error) {
        console.error('Rewarded ad failed:', error);
        onClosed(); // Asegurar que la UI se desbloquea si falla el anuncio
    }
};
