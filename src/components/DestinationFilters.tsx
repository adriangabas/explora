
interface DestinationFiltersProps {
    countries: string[];
    selectedCountry: string;
    sortOrder: string;
    onCountryChange: (country: string) => void;
    onSortChange: (order: string) => void;
    onClear: () => void;
}

function DestinationFilters({
    countries,
    selectedCountry,
    sortOrder,
    onCountryChange,
    onSortChange,
    onClear
}: DestinationFiltersProps) {

    return (
        <section className="destination-filters">

            <div>
                <label htmlFor="country-filter">
                    Filtrar por país
                </label>

                <select
                    id="country-filter"
                    value={selectedCountry}
                    onChange={(event) =>
                        onCountryChange(event.target.value)
                    }
                >
                    <option value="">Todos los países</option>

                    {countries.map((country) => (
                        <option key={country} value={country}>
                            {country}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="sort-order">
                    Ordenar destinos
                </label>

                <select
                    id="sort-order"
                    value={sortOrder}
                    onChange={(event) =>
                        onSortChange(event.target.value)
                    }
                >
                    <option value="asc">Nombre: A - Z</option>
                    <option value="desc">Nombre: Z - A</option>
                </select>
            </div>

            <button type="button" onClick={onClear}>
                Limpiar filtros
            </button>

        </section>
    );
}

export default DestinationFilters;
