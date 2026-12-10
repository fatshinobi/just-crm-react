import { render, screen } from '@testing-library/react';
import { MemoryRouter } from "react-router-dom";
import NewCard from './NewCard';

test("renders new card with correct path", () => {
    render(
        <MemoryRouter>
            <NewCard parentId={null} link_path={"/test/test"} />
        </MemoryRouter>
    );

    const card = screen.getByRole("link");
    expect(card).toHaveAttribute("href", "/test/test");
});
