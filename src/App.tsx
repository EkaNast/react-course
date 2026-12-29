import { ArrowRight, LogOut } from "lucide-react";
import { Button } from "./components/button";
import { Input } from "./components/input";
import { useState } from "react";
import { CityField } from "./components/city-field";
import { TariffCard } from "./components/tariff-card";
import { CardSurface } from "./components/card-surface";
import "./App.css";

function App() {
  const [departureCity, setDepartureCity] = useState("Москва");
  const [cityListOpen, setCityListOpen] = useState(false);
  const [destinationCity, setDestinationCity] = useState(
    "Оченьдлинноеназваниегородабезпробелов"
  );
  const [destinationListOpen, setDestinationListOpen] = useState(false);
  const [tariff, setTariff] = useState("express");

  return (
    <main className="demo">
      <h1>Проверка компонентов</h1>

      <section>
        <h2>Кнопки</h2>

        <Button rightIcon={<ArrowRight size={16} aria-hidden="true" />}>
          Рассчитать
        </Button>

        <Button
          size="regular"
          rightIcon={<LogOut size={16} aria-hidden="true" />}
        >
          Выйти
        </Button>

        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Найти</Button>
        <Button variant="ghost">Ghost</Button>
        <Button size="small">Small</Button>
        <Button disabled>Disabled</Button>
      </section>

      <section>
        <h2>Поля ввода</h2>

        <Input label="Value" defaultValue="Text" />

        <Input label="Focus" defaultValue="Text" />

        <Input label="Error" error defaultValue="Text" />

        <Input label="Error Focus" error defaultValue="Text" />

        <Input label="Disabled" disabled placeholder="Text" />
      </section>

      <section>
        <h2>Выбор города</h2>
        <CardSurface>
        <CityField
          label="Город отправки"
          city={departureCity}
          suggestions={["Санкт-Петербург", "Новосибирск", "Томск"]}
          onOpen={() => setCityListOpen(!cityListOpen)}
          onSelect={(city) => {
            setDepartureCity(city);
            setCityListOpen(false);
          }}
          leftIcon={
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM3.36 8C3.36 10.5626 5.4374 12.64 8 12.64C10.5626 12.64 12.64 10.5626 12.64 8C12.64 5.4374 10.5626 3.36 8 3.36C5.4374 3.36 3.36 5.4374 3.36 8Z"
                fill="var(--green-500)"
              />
            </svg>
          }
          rightIcon={
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="var(--input)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />

        {cityListOpen && (
          <div>
            {["Москва", "Санкт-Петербург", "Новосибирск", "Томск"].map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setDepartureCity(city);
                  setCityListOpen(false);
                }}
              >
                {city}
              </button>
            ))}
          </div>
        )}

        <CityField
          label="Город назначения"
          city={destinationCity}
          suggestions={["Новосибирск", "Томск", "Москва"]}
          onOpen={() => setDestinationListOpen(!destinationListOpen)}
          onSelect={(city) => {
            setDestinationCity(city);
            setDestinationListOpen(false);
            }}
          leftIcon={
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 8C16 12.4183 12.4183 16 8 16C3.58172 16 0 12.4183 0 8C0 3.58172 3.58172 0 8 0C12.4183 0 16 3.58172 16 8ZM3.36 8C3.36 10.5626 5.4374 12.64 8 12.64C10.5626 12.64 12.64 10.5626 12.64 8C12.64 5.4374 10.5626 3.36 8 3.36C5.4374 3.36 3.36 5.4374 3.36 8Z"
                fill="var(--foreground)"
              />
            </svg>
          }
          rightIcon={
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="var(--input)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          }
        />

        {destinationListOpen && (
          <div>
            {["Москва", "Санкт-Петербург", "Новосибирск", "Томск"].map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  setDestinationCity(city);
                  setDestinationListOpen(false);
                }}
              >
                {city}
              </button>
            ))}
          </div>
        )}
        <CityField
          label="Город отправки (недоступно)"
          city={departureCity}
          suggestions={["Санкт-Петербург", "Новосибирск", "Томск"]}
          onOpen={() => setCityListOpen(!cityListOpen)}
          onSelect={setDepartureCity}
          disabled
        />
        </CardSurface>
      </section>

      <section>
        <h2>Тарифы</h2>
        <div className="tariff-list">
          <TariffCard
            title="Экспресс-доставка до двери"
            price="780 ₽"
            duration="1 рабочий день"
            name="tariff"
            value="express"
            checked={tariff === "express"}
            onChange={setTariff}
            icon={
              <span
                style={{
                  width: 24,
                  height: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <path
                    d="M13.0833 14.4063L11.5833 7.57292L14.5 4.65625C15.75 3.40625 16.1667 1.73958 15.75 0.90625C14.9167 0.489583 13.25 0.90625 12 2.15625L9.08333 5.07292L2.25 3.57292C1.83333 3.48958 1.5 3.65625 1.33333 3.98958L1.08333 4.40625C0.916667 4.82292 1 5.23958 1.33333 5.48958L5.75 8.40625L4.08333 10.9062H1.58333L0.75 11.7396L3.25 13.4062L4.91667 15.9062L5.75 15.0729V12.5729L8.25 10.9062L11.1667 15.3229C11.4167 15.6562 11.8333 15.7396 12.25 15.5729L12.6667 15.4062C13 15.1562 13.1667 14.8229 13.0833 14.4063Z"
                    stroke="var(--foreground)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            }
          />

          <TariffCard
            title="Обычная доставка"
            price="325 ₽"
            duration="5 рабочих дней"
            name="tariff"
            value="standard"
            checked={tariff === "standard"}
            onChange={setTariff}
            icon={
              <span
                style={{
                  width: 24,
                  height: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M3.33268 5L1.66602 5.83333M8.33268 5H11.666M18.3327 5.83333L16.666 5M14.9993 15.8333C15.9198 15.8333 16.666 15.0871 16.666 14.1667V4.16667C16.666 3.24619 15.9198 2.5 14.9993 2.5H4.99935C4.07887 2.5 3.33268 3.24619 3.33268 4.16667V14.1667C3.33268 15.0871 4.07887 15.8333 4.99935 15.8333M14.9993 15.8333H4.99935M14.9993 15.8333V17.5M4.99935 15.8333V17.5M3.33268 9.16667H16.666M6.66602 12.5H6.67435M13.3327 12.5H13.341"
                    stroke="var(--foreground)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            }

          />
        </div>
      </section>
    </main>
  );
}

export default App;
