import { render, screen, waitFor } from '@testing-library/react';
import TagsCloud from './TagsCloud';

const mockCloudTags = [
    ["tag1", 5],
    ["tag2", 3],
    ["tag3", 1],
];

test("renders tags with correct text", () => {
    render(<TagsCloud cloudTags={mockCloudTags} processTag={jest.fn()} />);

    const tag1Button = screen.getByText("tag1(5)");
    const tag2Button = screen.getByText("tag2(3)");
    const tag3Button = screen.getByText("tag3(1)");

    expect(tag1Button).toBeInTheDocument();
    expect(tag2Button).toBeInTheDocument();
    expect(tag3Button).toBeInTheDocument();
});

test("renders tags with correct size", () => {
    render(<TagsCloud cloudTags={mockCloudTags} processTag={jest.fn()} />);

    const tag1Button = screen.getByText("tag1(5)");
    const tag2Button = screen.getByText("tag2(3)");
    const tag3Button = screen.getByText("tag3(1)");

    expect(tag1Button).toHaveClass("text-2xl");
    expect(tag2Button).toHaveClass("text-lg");
    expect(tag3Button).toHaveClass("text-base");
});

test("calls processTag with correct param", async () => {
    const processTag = jest.fn();
    render(<TagsCloud cloudTags={mockCloudTags} processTag={processTag} />);
    const tag2Button = screen.getByText("tag2(3)");
    tag2Button.click();

    await waitFor(() => expect(processTag).toHaveBeenCalledWith("tag2"));
});
