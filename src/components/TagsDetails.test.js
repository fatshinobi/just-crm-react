import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from "react-router-dom";
import TagsDetails from './TagsDetails';

const mockTags = ["tag1", "tag2", "tag3"];

test("renders tags with correct text", async () => {
    // Mock the API call to return mockTags
    jest.spyOn(global, 'fetch').mockResolvedValue({
        ok: true,
        status: 200,
        json: jest.fn().mockResolvedValue(mockTags),
        headers: { get: () => 'application/json' },
    });

    render(
        <MemoryRouter initialEntries={["/customers/5"]}>
            <Routes>
                <Route path="/customers/:id" element={<TagsDetails tagType={0} tagName="company" />} />
            </Routes>
        </MemoryRouter>
    );

    await waitFor(() => {
        const tag1Span = screen.getByText("tag1");
        const tag2Span = screen.getByText("tag2");
        const tag3Span = screen.getByText("tag3");

        expect(tag1Span).toBeInTheDocument();
        expect(tag2Span).toBeInTheDocument();
        expect(tag3Span).toBeInTheDocument();
    });

    jest.restoreAllMocks();
});
