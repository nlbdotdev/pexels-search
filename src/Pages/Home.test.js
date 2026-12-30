import { render, screen } from '@testing-library/react';
import Home from './Home';

test('renders a photo from the curated response', async () => {
    const previousFetch = global.fetch;
    global.fetch = jest.fn().mockResolvedValue({
        json: async () => ({
            payload: {
                photos: [{ alt: 'Sample mountain', src: { medium: '/mountain.jpg' } }],
                total_results: 1,
                per_page: 15,
            },
        }),
    });

    try {
        render(<Home />);
        expect((await screen.findByAltText('Sample mountain')).getAttribute('src')).toBe('/mountain.jpg');
        expect(global.fetch).toHaveBeenCalledWith(expect.stringMatching(/curated\/1$/), expect.anything());
    } finally {
        global.fetch = previousFetch;
    }
});
