import { getFrameMetadata } from '@coinbase/onchainkit/frame';
import type { Metadata } from 'next';

const frameMetadata = getFrameMetadata({
    buttons: [
        {
            label: '🔵 PRESS FOR GOOD VIBES',
        },
    ],
    image: {
        src: 'https://basedwishes.vercel.app/hero.png', // We will need a hero image
        aspectRatio: '1:1',
    },
    postUrl: 'https://basedwishes.vercel.app/api/frame',
});

export const metadata: Metadata = {
    title: 'Based Wishes',
    description: 'Get a daily dose of on-chain positivity.',
    openGraph: {
        title: 'Based Wishes',
        description: 'Get a daily dose of on-chain positivity.',
        images: ['https://basedwishes.vercel.app/hero.png'],
    },
    other: {
        ...frameMetadata,
    },
};

export default function Page() {
    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif', textAlign: 'center', backgroundColor: '#0052FF', color: 'white', height: '100vh' }}>
            <h1>🔵 Based Wishes</h1>
            <p>Click the button in Warpcast to receive a wish.</p>
        </div>
    );
}
