import { render, screen } from '@testing-library/react';
import RecordList from './RecordList';

jest.mock('./Card', () => {
    const React = require('react');

    return function MockCard() {
        return React.createElement('div', { 'data-testid': 'card' });
    };
});

const records = [{ id: 1 }, { id: 2 }, { id: 3 }];

test('renders one Card per record', () => {
    render(
        <RecordList
            records={records}
            defaultImage="/placeholder.png"
            onDelete={jest.fn()}
        />
    );

    expect(screen.getAllByTestId('card')).toHaveLength(records.length);
});

test('renders no Cards when records is empty', () => {
    render(
        <RecordList
            records={[]}
            defaultImage="/placeholder.png"
            onDelete={jest.fn()}
        />
    );

    expect(screen.queryAllByTestId('card')).toHaveLength(0);
});
