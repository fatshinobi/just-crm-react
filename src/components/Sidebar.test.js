import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Sidebar from './Sidebar'

test("renders menu items with correct text", () => {
    render(
        <MemoryRouter>
            <Sidebar />
        </MemoryRouter>
    );

    const companyMenu = screen.getByText("Create Company");
    const personMenu = screen.getByText("Create Person");
    const appointmentMenu = screen.getByText("Create Appointment");
    const opportunityMenu = screen.getByText("Create Opportunity");

    expect(companyMenu).toBeInTheDocument();
    expect(personMenu).toBeInTheDocument();
    expect(appointmentMenu).toBeInTheDocument();
    expect(opportunityMenu).toBeInTheDocument();

});

test("company menu item has correct address", () => {
    render(
        <MemoryRouter>
            <Sidebar />
        </MemoryRouter>
    );

    const companyMenu = screen.getByText("Create Company");

    expect(companyMenu).toHaveAttribute("href", "/company/create");
});

test("person menu item has correct address", () => {
    render(
        <MemoryRouter>
            <Sidebar />
        </MemoryRouter>
    );

    const personMenu = screen.getByText("Create Person");

    expect(personMenu).toHaveAttribute("href", "/person/create");
});

test("appointment menu item has correct address for default", () => {
    render(
        <MemoryRouter>
            <Sidebar />
        </MemoryRouter>
    );

    const appointmentMenu = screen.getByText("Create Appointment");

    expect(appointmentMenu).toHaveAttribute("href", "/dashboard/appointments/create");
});

test("appointment menu item has correct address for companies", () => {
    render(
        <MemoryRouter initialEntries={["/companies"]}>
            <Sidebar />
        </MemoryRouter>
    );

    const appointmentMenu = screen.getByText("Create Appointment");

    expect(appointmentMenu).toHaveAttribute("href", "/dashboard/appointments/create");
});

test("appointment menu item has correct address for people", () => {
    render(
        <MemoryRouter initialEntries={["/people"]}>
            <Sidebar />
        </MemoryRouter>
    );

    const appointmentMenu = screen.getByText("Create Appointment");

    expect(appointmentMenu).toHaveAttribute("href", "/dashboard/appointments/create");
});

test("opportunity menu item has correct address for default", () => {
    render(
        <MemoryRouter>
            <Sidebar />
        </MemoryRouter>
    );

    const opportunityMenu = screen.getByText("Create Opportunity");

    expect(opportunityMenu).toHaveAttribute("href", "/opportunities/create");
});

test("opportunity menu item has correct address for companies", () => {
    render(
        <MemoryRouter initialEntries={["/companies"]}>
            <Sidebar />
        </MemoryRouter>
    );

    const opportunityMenu = screen.getByText("Create Opportunity");

    expect(opportunityMenu).toHaveAttribute("href", "/opportunities/create");
});

test("opportunity menu item has correct address for people", () => {
    render(
        <MemoryRouter initialEntries={["/people"]}>
            <Sidebar />
        </MemoryRouter>
    );

    const opportunityMenu = screen.getByText("Create Opportunity");

    expect(opportunityMenu).toHaveAttribute("href", "/opportunities/create");
});
