openapi: 3.0.1
info:
  title: RentCarSoft Rest API
  description: >
    RentCarSoft Rest API. Aby używać opisanych poniżej metod musisz posiadać konto w systemie oraz wygenerować klucz API.
    Gdy token API ma włączone JWT (`useJwt`), odpowiedź jest kodowana jako token JWT zamiast zwykłego JSON.
    Parametr zapytania `dataType` (json/xml) określa format danych. Błędy autoryzacji zwracają HTTP 401 z treścią `"401"`.
    1.0.12: poprawione mark/model; calculatedPrice dla oneTimeFee bez × dni; id linii kalkulacji = id encji;
    quantity oraz ilosc dla akcesoriów; walidacje onlyAvailable+daty oraz longTerm+iloscMiesiecy; uzupełniona dokumentacja.
  version: 1.0.12
  contact:
    name: RentCarSoft
    url: https://rentcarsoft.pl
    email: biuro@rentcarsoft.pl
servers:
  - url: https://{Domain}/api/v4/
    variables:
      Domain:
        default: demo.rentcarsoft.pl
        description: Domena systemu klienta
tags:
  - name: Płatności
    description: Informacje o płatnościach
  - name: Oferta
    description: Informacje o autach z "Oferta Strona"
  - name: Oddziały
    description: Informacje o oddziałach firmy
  - name: Punkty obsługi
    description: Informacje o punktach obsługi firmy
  - name: Grupy cenowe
    description: Informacje o grupach cenowych firmy
  - name: Akcesoria
    description: Informacje o zdefiniowanych akcesoriach
  - name: Dodatki
    description: Informacje o zdefiniowanych dodatkach
  - name: Klienci
    description: Informacje o klientach
  - name: Kierowcy klientów
    description: Informacje o kierowach klientów
  - name: Reprezentanci klientów
    description: Informacje o reprezentantach klientów
  - name: Rezerwacje
    description: Informacje o rezerwacjach
  - name: Flota
    description: Informacje o pojazdach we flocie
  - name: Blokady pojazdów
    description: Zakładanie, przedłużanie, usuwanie i lista blokad pojazdu
  - name: Waluty
    description: Informacje o walutach
  - name: Języki
    description: Informacje o językach obsługi (parametr `lang`)
paths:
  /currencies.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Waluty
      summary: Pobranie listy walut
      description: Umożliwia pobranie listy walut
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  properties:
                    id:
                      type: integer
                      description: Id waluty
                    name:
                      type: string
                      description: Nazwa waluty
                    code:
                      type: string
                      description: Kod waluty
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /languages.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Języki
      summary: Pobranie listy języków
      description: |
        Zwraca języki obsługi firmy z tabeli `obslugiwane_jezyki` (aktywne z `jezyki_do_obslugi`).
        Gdy firma nie ma skonfigurowanych obsługiwanych języków, zwraca wszystkie z `active = 1`.
        Pole `default` wskazuje domyślny język rezerwacji firmy (`firmy.domyslny_jezyk_rezerwacji`).

        Parametr zapytania `lang` w innych endpointach przyjmuje wartość `kod` (np. `en`, `de`) lub numeryczne `id` z tej listy.
        Domyślnie `pl` (id `1`). Dotyczy m.in. nazw segmentów cenowych, nazw i instrukcji punktów obsługi oraz innych pól wielojęzycznych.
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Language'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /tpay_payment_methods.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Płatności
      summary: Pobranie dostępnych typów płatności TPay
      description: Umożliwia pobranie dostępnych typów płatności TPay
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  properties:
                    id:
                      type: integer
                      description: Id metody płatności
                    name:
                      type: string
                      description: Nazwa metody płatności
                    img:
                      type: string
                      description: Grafika płatności
                    banks:
                      type: integer
                      description: Nazwa banku
                    mainBankId:
                      type: integer
                      description: Id banku
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /payment_types.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Płatności
      summary: Pobranie dostępnych typów płatności
      description: Umożliwia pobranie dostępnych typów płatności
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  properties:
                    id:
                      type: integer
                      description: Id metody płatności
                    name:
                      type: string
                      description: Nazwa metody płatności
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /reservation_calculate.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Rezerwacje
      summary: Kalkulacja ceny rezerwacji
      description: Umożliwia kalkulację ceny rezerwacji
      parameters:
        - in: query
          name: offerId
          required: true
          description: Id pojazdu z oferty
          schema:
            type: integer
        - in: query
          name: pickUpPoint
          required: true
          description: Id punktu podstawienia
          schema:
            type: integer
        - in: query
          name: pickupDate
          required: true
          description: Data podstawienia
          schema:
            type: string
        - in: query
          name: returnPoint
          required: true
          description: Id punktu zwrotu
          schema:
            type: integer
        - in: query
          name: returnDate
          required: true
          description: Data zwrotu
          schema:
            type: string
        - in: query
          name: checkAvailable
          required: false
          description: Informacja czy API ma sprawdzić dostępność pojazdu
          schema:
            type: boolean
            default: false
        - in: query
          name: onlyAvailableAtLocation
          required: false
          description: >
            Gdy true, dostępność (available) liczona jest po terminie oraz po oddziale
            punktu podstawienia (pickUpPoint). Włącza też checkAvailable.
          schema:
            type: boolean
            default: false
        - in: query
          name: addKeys
          required: false
          description: Lista kluczy oferty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: pickUpAddress
          description: Adres punktu podstawienia
          schema:
            type: string
        - in: query
          name: returnAddress
          description: Adres punktu zwrotu
          schema:
            type: string
        - in: query
          name: clientId
          description: Id klienta
          schema:
            type: integer
        - in: query
          name: mileageLimit
          description: Informacja czy rezerwacja jest z limitem km
          schema:
            type: boolean
            default: false
        - in: query
          name: promoCode
          description: Kod promocyjny
          schema:
            type: string
        - in: query
          name: longTerm
          required: false
          description: >
            Kalkulacja długoterminowa. Gdy true/1, wymagany jest parametr iloscMiesiecy (>= 1).
            W odpowiedzi pojawiają się dodatkowe pola (cena_miesieczna_najmu, razem_jednorazowo,
            razem_miesiecznie_najem_akcesoria_dodatki, limitKmMonth, limitKmTotal, iloscMiesiecy).
          schema:
            type: boolean
            default: false
        - in: query
          name: iloscMiesiecy
          required: false
          description: Liczba miesięcy (wymagana gdy longTerm=1)
          schema:
            type: integer
        - in: query
          name: limitKmMiesieczny
          required: false
          description: Miesięczny limit km (wynajem długoterminowy)
          schema:
            type: integer
        - in: query
          name: addons
          description: Lista dodatków
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: accessories
          description: >
            Lista akcesoriów. Ilość można podać jako `quantity` (zalecane, zgodne ze schematem)
            albo `ilosc` (alias kompatybilności).
          schema:
            type: array
            items:
              type: object
              properties:
                id:
                  type: integer
                  description: Id akcesoria
                quantity:
                  type: integer
                  description: Ilość (preferowane)
                ilosc:
                  type: integer
                  description: Alias dla quantity (kompatybilność wsteczna)
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  release:
                    type: object
                    description: Informacje o wydaniu
                    properties:
                      id:
                        type: integer
                        description: Identyfikator punktu wydania
                      name:
                        type: string
                        description: Nazwa punktu wydania
                      longitude:
                        type: number
                        description: Długość geograficzna punktu wydania
                      latitude:
                        type: number
                        description: Szerokość geograficzna punktu wydania
                      from:
                        type: string
                        description: Godzina otwarcia
                      to:
                        type: string
                        description: Godzina zamknięcia
                      data:
                        type: string
                        description: Data wydania
                  return:
                    type: object
                    description: Informacje o zwrocie
                    properties:
                      id:
                        type: integer
                        description: Identyfikator punktu zwrotu
                      name:
                        type: string
                        description: Nazwa punktu zwrotu
                      longitude:
                        type: number
                        description: Długość geograficzna punktu zwrotu
                      latitude:
                        type: number
                        description: Szerokość geograficzna punktu zwrotu
                      from:
                        type: string
                        description: Godzina otwarcia
                      to:
                        type: string
                        description: Godzina zamknięcia
                      data:
                        type: string
                        description: Data zwrotu
                  vehicle:
                    type: object
                    description: Informacje o aucie
                    properties:
                      id:
                        type: integer
                        description: Id oferty
                      priceSegment:
                        type: integer
                        description: Id grupy cenowej
                      image:
                        type: string
                        nullable: true
                        description: Identyfikator grafiki
                      imageWebp:
                        type: string
                        nullable: true
                        description: Identyfikator grafiki w formacie webp
                      name:
                        type: string
                        description: Nazwa oferty
                      isAvailable:
                        type: boolean
                        description: >
                          Luźna informacja, czy w terminie jest jakikolwiek pojazd oferty
                          bez nakładającej się rezerwacji lub blokady grafiku.
                          Nie uwzględnia statusu magazynu ani cennika pojazdu.
                          Wiążące jest pole available (przy checkAvailable=1).
                      price:
                        type: number
                        description: Cena
                      priceDiscounted:
                        type: number
                        description: Cena z obniżkami
                      priceWithoutDiscount:
                        type: number
                        description: Cena bez obniżek
                      mileageLimit:
                        type: number
                        description: Limit km
                      mileageLimitFee:
                        type: number
                        description: Cena za przekroczenie km
                      details:
                        type: array
                        description: Lista szczegółów auta oferty
                        items:
                          type: string
                  available:
                    type: integer
                    nullable: true
                    description: >
                      Wiążąca dostępność. Pole jest zwracane tylko przy checkAvailable=1.
                      1, gdy termin wydania i zwrotu nie jest zablokowany oraz jest wolny pojazd
                      ze statusem magazynu, który nie blokuje auta, i z przypisanym cennikiem.
                      0 w pozostałych przypadkach. vehicle.isAvailable może być true przy available=0.
                  prices:
                    type: object
                    description: Informacje o cenach
                    properties:
                      total:
                        type: number
                        description: Cena łączna
                      pickUp:
                        type: number
                        description: Cena podstawienia
                      return:
                        type: number
                        description: Cena zwrotu
                      relocation:
                        type: number
                        description: Cena relokacji
                      rent:
                        type: number
                        description: Cena wynajmu
                      hours:
                        type: integer
                        description: Ilość godzin
                      days:
                        type: integer
                        description: Ilość dni
                      addons:
                        type: array
                        description: Cennik dodatków
                        items:
                          type: object
                          description: Ceny dodatku
                          properties:
                            id:
                              type: integer
                              description: Id dodatku
                            price:
                              type: number
                              description: Cena linii (łączna)
                            suggested:
                              type: number
                              description: Sugerowana cena
                            itemPrice:
                              type: number
                              description: Cena jednostkowa
                            isOneTime:
                              type: boolean
                              description: Informacja czy cena jest jednorazowa
                            name:
                              type: string
                              description: Nazwa
                            nameEn:
                              type: string
                              description: Nazwa w wersji EN
                      accessories:
                        type: array
                        description: Cennik akcesoriów
                        items:
                          type: object
                          description: Ceny akcesorium
                          properties:
                            id:
                              type: integer
                              description: Id akcesorium
                            price:
                              type: number
                              description: Cena linii (łączna)
                            suggested:
                              type: number
                              description: Sugerowana cena
                            itemPrice:
                              type: number
                              description: Cena jednostkowa
                            isOneTime:
                              type: boolean
                              description: Informacja czy cena jest jednorazowa
                            name:
                              type: string
                              description: Nazwa
                            nameEn:
                              type: string
                              description: Nazwa w wersji EN
                      razem_miesiecznie_najem_akcesoria_dodatki:
                        type: number
                        description: Tylko longTerm=1 — suma miesięczna (najem + akcesoria + dodatki)
                      razem_jednorazowo:
                        type: number
                        description: Tylko longTerm=1 — opłaty jednorazowe (m.in. oneTime + podstawienie/zwrot)
                      cena_miesieczna_najmu:
                        type: number
                        description: Tylko longTerm=1 — miesięczna cena najmu (z limitem km)
                      limitKmMonth:
                        type: integer
                        description: Tylko longTerm=1 — miesięczny limit km
                      limitKmTotal:
                        type: integer
                        description: Tylko longTerm=1 — łączny limit km na okres
                  iloscMiesiecy:
                    type: integer
                    description: Tylko longTerm=1 — liczba miesięcy z żądania
                  limitKmMiesieczny:
                    type: integer
                    description: Tylko longTerm=1 — miesięczny limit km z żądania
        400:
          description: >
            Błędne parametry (np. longTerm=1 bez iloscMiesiecy). Body: { success: false, error: "..." }.
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /reservation.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Rezerwacje
      summary: Tworzenie rezerwacji
      description: Umożliwia stworzenie rezerwacji. Parametry przekazywane w ciele żądania jako JSON (Content-Type application/json), nie jako query string. Pola currencyId i paymentGroup mogą być dodatkowo przekazane jako application/x-www-form-urlencoded.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ReservationCreateRequest'
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: integer
                    description: Id stworzonej rezerwacji
                  success:
                    type: boolean
                    description: Informacja czy rezerwacja została utworzona
                  unique:
                    type: boolean
                    description: Informacja czy rezerwacja jest unikalna (brak duplikatu)
                  paymentUrl:
                    type: string
                    nullable: true
                    description: >
                      Adres url płatności online zwracany w tej samej odpowiedzi, gdy paymentMethod
                      to Przelewy24, PayU, TPay albo viva.com (nazwa z payment_types, bez wariantu POS)
                      i bramka jest skonfigurowana. Id viva.com nie jest stałe między instalacjami.
                      Osobne wywołanie nie jest potrzebne. advance=true oznacza link do zaliczki.
                  paymentError:
                    type: string
                    nullable: true
                    description: Rezerwacja została zapisana, ale linku płatności nie udało się wygenerować. Nie ponawiaj tworzenia rezerwacji.
        400:
          description: Błędne parametry zapytania
        401:
          $ref: '#/components/responses/UnauthorizedError'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
        500:
          $ref: '#/components/responses/ServerError'
  /reservation/{reservationId}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Rezerwacje
      summary: Pobranie rezerwacji
      description: >
        Umożliwia pobranie pojedynczej rezerwacji po id. Odpowiedź zawiera m.in. identifier,
        pickupWorkerId, returnWorkerId oraz słownik employees (id → imię i nazwisko) dla raportów wydań i zwrotów.
      parameters:
        - in: path
          name: reservationId
          required: true
          description: Id rezerwacji
          schema:
            type: integer
        - in: query
          name: clientKeys
          required: false
          description: Lista id kluczy klientów które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: offerKeys
          required: false
          description: Lista id kluczy oferty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: fleetKeys
          required: false
          description: Lista id kluczy floty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: driverKeys
          required: false
          description: Lista id kluczy kierowców klienta które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Reservation'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /reservations/{clientId}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Rezerwacje
      summary: Pobranie listy rezerwacji klienta
      description: Umożliwia pobranie listy rezerwacji klienta
      parameters:
        - in: path
          name: clientId
          required: true
          description: Id klienta
          schema:
            type: integer
        - in: query
          name: clientKeys
          required: false
          description: Lista id kluczy klientów które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: offerKeys
          required: false
          description: Lista id kluczy oferty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: fleetKeys
          required: false
          description: Lista id kluczy floty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: driverKeys
          required: false
          description: Lista id kluczy kierowców klienta które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Reservation'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /reservationsall.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Rezerwacje
      summary: Pobranie listy rezerwacji wszystkich lub po zakresie dat
      description: |
        Umożliwia pobranie listy rezerwacji wszystkich lub po zakresie dat.
        Parametry `data_od`/`data_do` filtrują po okresie wynajmu (nakładanie się przedziału odbior–zwrot).
        Parametry `created_od`/`created_do` filtrują po dacie utworzenia rezerwacji.
        Gdy podane są oba zestawy, pierwszeństwo mają `created_od`/`created_do`.
        Każdy element zawiera m.in. `identifier`, `pickupWorkerId`, `returnWorkerId` oraz słownik `employees` (id → imię i nazwisko) do raportów wydań i zwrotów.
      parameters:
        - in: query
          name: data_od
          required: false
          description: Data okresu wynajmu od (filtr po odbiorze/zwrocie, format YYYY-mm-dd)
          schema:
            type: string
        - in: query
          name: data_do
          required: false
          description: Data okresu wynajmu do (filtr po odbiorze/zwrocie, format YYYY-mm-dd)
          schema:
            type: string
        - in: query
          name: created_od
          required: false
          description: Data utworzenia rezerwacji od (format YYYY-mm-dd). Wymaga też created_do.
          schema:
            type: string
        - in: query
          name: created_do
          required: false
          description: Data utworzenia rezerwacji do (format YYYY-mm-dd). Wymaga też created_od.
          schema:
            type: string
        - in: query
          name: clientKeys
          required: false
          description: Lista id kluczy klientów które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: offerKeys
          required: false
          description: Lista id kluczy oferty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: fleetKeys
          required: false
          description: Lista id kluczy floty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: driverKeys
          required: false
          description: Lista id kluczy kierowców klienta które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Reservation'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client_representative/{representativeId}:
    delete:
      security:
        - bearerAuth: [ ]
      tags:
        - Reprezentanci klientów
      summary: Usunięcie reprezentanta klienta
      description: Umożliwia usunięcie reprezentanta klienta
      parameters:
        - in: path
          name: representativeId
          required: true
          description: Id reprezentanta
          schema:
            type: integer
      responses:
        204:
          description: OK
        404:
          description: Nie znaleziono reprezentanta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    put:
      security:
        - bearerAuth: [ ]
      tags:
        - Reprezentanci klientów
      summary: Aktualizacja reprezentnata klienta
      description: Umożliwia aktualizacja reprezentnata klienta
      parameters:
        - in: path
          name: representativeId
          required: true
          description: Id reprezentanta
          schema:
            type: integer
        - in: query
          name: surname
          required: true
          description: Nazwisko
          schema:
            type: string
        - in: query
          name: phone
          required: false
          description: Telefon
          schema:
            type: string
        - in: query
          name: email
          required: false
          description: Email
          schema:
            type: string
        - in: query
          name: identityDocument
          required: false
          description: Dokument tożsamości
          schema:
            type: string
        - in: query
          name: pesel
          required: false
          description: PESEL
          schema:
            type: string
        - in: query
          name: drivingLicenseNo
          required: false
          description: Nr prawo jazdy
          schema:
            type: string
        - in: query
          name: city
          required: false
          description: Miasto
          schema:
            type: string
        - in: query
          name: address
          required: false
          description: Adres
          schema:
            type: string
        - in: query
          name: postalCode
          required: false
          description: Kod pocztowy
          schema:
            type: string
      responses:
        204:
          description: OK
        404:
          description: Nie znaleziono reprezentanta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Reprezentanci klientów
      summary: Informacje o reprezentancie
      description: Zwraca informacje o reprezentancie
      parameters:
        - in: path
          name: representativeId
          required: true
          description: Id reprezentanta
          schema:
            type: integer
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ClientRepresentative'
        404:
          description: Nie znaleziono reprezentanta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client_representatives/{clientId}:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Reprezentanci klientów
      summary: Tworzenie reprezentnata klienta
      description: Umożliwia tworzenie reprezentnata klienta
      parameters:
        - in: path
          name: clientId
          required: true
          description: Id klienta
          schema:
            type: integer
        - in: query
          name: name
          required: true
          description: Imię
          schema:
            type: string
        - in: query
          name: surname
          required: true
          description: Nazwisko
          schema:
            type: string
        - in: query
          name: phone
          required: false
          description: Telefon
          schema:
            type: string
        - in: query
          name: email
          required: false
          description: Email
          schema:
            type: string
        - in: query
          name: identityDocument
          required: false
          description: Dokument tożsamości
          schema:
            type: string
        - in: query
          name: pesel
          required: false
          description: PESEL
          schema:
            type: string
        - in: query
          name: drivingLicenseNo
          required: false
          description: Nr prawo jazdy
          schema:
            type: string
        - in: query
          name: city
          required: false
          description: Miasto
          schema:
            type: string
        - in: query
          name: address
          required: false
          description: Adres
          schema:
            type: string
        - in: query
          name: postalCode
          required: false
          description: Kod pocztowy
          schema:
            type: string
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  representativeId:
                    type: integer
                    description: Id stworzonego reprezentanta
        404:
          description: Nie znaleziono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Reprezentanci klientów
      summary: Lista reprezentnatów klienta
      description: Zwraca listę reprezentnatów klienta
      parameters:
        - in: path
          name: clientId
          required: true
          description: Id klienta
          schema:
            type: integer
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/ClientRepresentative'
        404:
          description: Nie znaleziono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client_driver_keys.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Kierowcy klientów
      summary: Lista kluczy kierowców klienta
      description: Zwraca listę kluczy kierowców klienta
      parameters:
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Key'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client_driver/{driverId}.json:
    delete:
      security:
        - bearerAuth: [ ]
      tags:
        - Kierowcy klientów
      summary: Usunięcie kierowcy
      description: Usunięcie kierowcy
      parameters:
        - in: path
          name: driverId
          required: true
          description: Id kierowcy
          schema:
            type: integer
      responses:
        204:
          description: OK
        404:
          description: Nie znaleziono kierowcy
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    put:
      security:
        - bearerAuth: [ ]
      tags:
        - Kierowcy klientów
      summary: Aktualizacja danych kierowcy
      description: Metoda pozwala na aktualizację danych kierowcy
      parameters:
        - in: path
          name: driverId
          required: true
          description: Id kierowcy
          schema:
            type: integer
        - in: query
          name: keys
          required: false
          description: Wartości pól które mają zostać zaktualizowane
          schema:
            type: array
            items:
              $ref: '#/components/schemas/KeyValue'
      responses:
        204:
          description: OK
        400:
          description: Błędne parametry zapytania
        404:
          description: Nie znalezniono kierowcy
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Kierowcy klientów
      summary: Zwraca informację o kierowcy
      description: Zwraca informację o kierowcy
      parameters:
        - in: path
          name: driverId
          required: true
          description: Id kierowcy
          schema:
            type: integer
        - in: query
          name: keys
          required: false
          description: Lista id kluczy klientów które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ClientDriver'
        404:
          description: Nie znalezniono kierowcy
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client_drivers/{clientId}.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Kierowcy klientów
      summary: Stworzenie kierowcy
      description: Metoda pozwala na stworzenie kierowcy
      parameters:
        - in: path
          name: clientId
          required: true
          description: Id klienta
          schema:
            type: integer
        - in: query
          name: keys
          required: true
          description: Wartości pól które mają zostać zapisane
          schema:
            type: array
            items:
              $ref: '#/components/schemas/KeyValue'
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  driverId:
                    type: integer
                    description: Id nowo stworzonego kierowcy
        400:
          description: Błędne parametry zapytania
        404:
          description: Nie znalezniono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Kierowcy klientów
      summary: Zwraca listę kierowców klienta
      description: Zwraca listę kierowców klienta
      parameters:
        - in: path
          name: clientId
          required: true
          description: Id klienta
          schema:
            type: integer
        - in: query
          name: keys
          required: false
          description: Lista id kluczy klientów które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/ClientDriver'
        404:
          description: Nie znalezniono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /clients.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Stworzenie klienta
      description: Metoda pozwala na stworzenie klienta. Parametry w ciele żądania JSON.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ isCompany, keys ]
              properties:
                isCompany:
                  type: boolean
                password:
                  type: string
                keys:
                  type: array
                  items:
                    $ref: '#/components/schemas/KeyValue'
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  clientId:
                    type: integer
                    description: Id nowo stworzonego klienta
        400:
          description: Błędne parametry zapytania
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client/password/{clientId}.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Aktualizacja hasła klienta
      description: Ustawia nowe hasło klienta. Hasło jest w treści JSON. Metoda to POST.
      parameters:
        - in: path
          name: clientId
          required: true
          description: Id klienta
          schema:
            type: integer
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ password ]
              properties:
                password:
                  type: string
                  description: Nowe hasło klienta
      responses:
        204:
          description: OK
        404:
          description: Nie znalezniono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client/password/recovery.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Pobranie kodu odzyskiwania hasła
      description: >
        Zwraca aktualny kod odzyskiwania hasła zapisany przy kliencie.
        Adres e-mail jest parametrem query string. Dopasowanie jest równością SQL
        i zwraca jednego klienta.
      parameters:
        - in: query
          name: email
          required: true
          description: Adres email klienta
          schema:
            type: string
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  token:
                    type: string
                    nullable: true
                    description: Token odzyskiwania hasła
        404:
          description: Nie znalezniono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    put:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Ustawienie nowego hasła (odzyskiwanie hasła)
      description: >
        Ustawia nowe hasło klienta znalezionego po e-mailu. E-mail i hasło są w treści JSON.
        Metoda nie sprawdza kodu odzyskiwania. Po udanym zapisie kod jest kasowany.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ email, password ]
              properties:
                email:
                  type: string
                  description: Adres email klienta
                password:
                  type: string
                  description: Nowe hasło klienta
      responses:
        204:
          description: OK
        404:
          description: Nie znalezniono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Wysłanie kodu odzyskiwania hasła
      description: >
        Wysyła klientowi e-mail z nowym 5-cyfrowym kodem i nadpisuje poprzedni kod.
        Adres e-mail jest w treści JSON. Kod nie ma daty ważności.
        Wymagany jest szablon maila odzyskiwania hasła klienta.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ email ]
              properties:
                email:
                  type: string
                  description: Adres email klienta
      responses:
        204:
          description: OK
        404:
          description: Nie znalezniono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client/{clientId}.json:
    put:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Aktualizacja danych klienta
      description: >
        Aktualizuje wartości pól własnych klienta. Lista pól jest w treści JSON.
      parameters:
        - in: path
          name: clientId
          required: true
          description: Id klienta
          schema:
            type: integer
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ keys ]
              properties:
                keys:
                  type: array
                  description: Wartości pól, które mają zostać zapisane
                  items:
                    $ref: '#/components/schemas/KeyValue'
      responses:
        204:
          description: OK
        400:
          description: Błędne parametry zapytania
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Pobranie informacji o klienta
      description: Metoda zezwala na pobranie pełnych informacji o kliencie
      parameters:
        - in: path
          name: clientId
          required: true
          description: Id klienta
          schema:
            type: integer
        - in: query
          name: keys
          required: false
          description: Lista id kluczy klientów które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Client'
        404:
          description: Nie znaleziono klienta
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client/login.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Logowanie klienta
      description: >
        Loguje klienta adresem e-mail i hasłem. Oba pola są w treści JSON.
        Przy kilku klientach z tym samym adresem zwracany jest pierwszy znaleziony rekord.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ email, password ]
              properties:
                email:
                  type: string
                  description: Adres email klienta
                password:
                  type: string
                  description: Hasło klienta
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: object
                properties:
                  clientId:
                    type: integer
                    description: Id klienta
        404:
          description: Nie udało się znaleźć użytkownika o podanych danych
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /client_keys.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Klienci
      summary: Lista kluczy klientów
      description: Zwraca listę kluczy klientów
      parameters:
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/CustomerKey'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /addon/{addonId}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Dodatki
      summary: Informacja o dodatku
      description: Zwraca informacje o dodatku
      parameters:
        - in: path
          name: addonId
          required: true
          description: Identyfikator dodatku
          schema:
            type: integer
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
        - in: query
          name: promoCode
          required: false
          description: Kod promocyjny
          schema:
            type: string
        - in: query
          name: pickupDate
          required: false
          description: Data podstawienia
          schema:
            type: string
        - in: query
          name: returnDate
          required: false
          description: Data zwrotu
          schema:
            type: string
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Addon'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /addons.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Dodatki
      summary: Lista zdefiniowanych dodatków
      description: Zwraca listę zdefiniowanych dodatków
      parameters:
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
        - in: query
          name: clients
          required: false
          description: Id klientów
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: priceSegments
          required: false
          description: Id grup cenowych [CZEKA NA MERGE wb_addons_muli_relation!!!]
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: loadLongTerm
          required: false
          description: >
            Filtr dodatków długoterminowych (wys_dlugo + monthly_price).
            Alias: longTerm (oba parametry są akceptowane).
          schema:
            type: boolean
        - in: query
          name: longTerm
          required: false
          description: Alias dla loadLongTerm
          schema:
            type: boolean
        - in: query
          name: promoCode
          required: false
          description: Kod promocyjny
          schema:
            type: string
        - in: query
          name: pickupDate
          required: false
          description: Data podstawienia
          schema:
            type: string
        - in: query
          name: returnDate
          required: false
          description: Data zwrotu
          schema:
            type: string
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Addon'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /accessory/{accessoryId}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Akcesoria
      summary: Informacja o akcesorium
      description: Zwraca informacje o akcesorium
      parameters:
        - in: path
          name: accessoryId
          required: true
          description: Identyfikator akcesorium
          schema:
            type: integer
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
        - in: query
          name: promoCode
          required: false
          description: Kod promocyjny
          schema:
            type: string
        - in: query
          name: pickupDate
          required: false
          description: Data podstawienia
          schema:
            type: string
        - in: query
          name: returnDate
          required: false
          description: Data zwrotu
          schema:
            type: string
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Accessory'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /accessories.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Akcesoria
      summary: Lista zdefiniowanych akcesoriów
      description: Zwraca listę zdefiniowanych akcesoriów
      parameters:
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
        - in: query
          name: customers
          required: false
          description: Id klientów (filtr)
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: priceSegments
          required: false
          description: Id grup cenowych [CZEKA NA MERGE wb_addons_muli_relation!!!]
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: loadLongTerm
          required: false
          description: >
            Filtr akcesoriów długoterminowych (wys_dlugo=1 oraz monthly_price).
            Alias: longTerm (oba parametry są akceptowane).
          schema:
            type: boolean
        - in: query
          name: longTerm
          required: false
          description: Alias dla loadLongTerm
          schema:
            type: boolean
        - in: query
          name: promoCode
          required: false
          description: Kod promocyjny
          schema:
            type: string
        - in: query
          name: pickupDate
          required: false
          description: Data podstawienia
          schema:
            type: string
        - in: query
          name: returnDate
          required: false
          description: Data zwrotu
          schema:
            type: string
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Accessory'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /price_group_keys.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Grupy cenowe
      summary: Lista kluczy grup cenowych
      description: Zwraca listę kluczy grup cenowych
      parameters:
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Key'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /price_groups.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Grupy cenowe
      summary: Lista grup cenowych
      description: Zwraca listę grup cenowych
      parameters:
        - in: query
          name: keys
          required: false
          description: Lista id kluczy grupy cenowej które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: searchWith
          required: false
          description: Warunki pobierania ofert w postaci mapy kluczy i oczekiwanych wartości
          schema:
            type: array
            items:
              $ref: '#/components/schemas/KeyValueSearch'
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/PriceGroup'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /price_group/{priceGroupId}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Grupy cenowe
      summary: Lista grup cenowych
      description: Zwraca listę grup cenowych
      parameters:
        - in: path
          name: priceGroupId
          required: true
          description: Identyfikator grupy cenowej
          schema:
            type: integer
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/PriceGroup'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        500:
          $ref: '#/components/responses/ServerError'
  /service_point_keys.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Punkty obsługi
      summary: Lista kluczy punktu obsługi
      description: Zwraca listę kluczy punktu obsługi
      parameters:
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Key'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /service_points.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Punkty obsługi
      summary: Lista punktów obsługi
      description: Zwraca listę punktów obsługi
      parameters:
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
        - in: query
          name: keys
          required: false
          description: Lista id kluczy oferty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: departments
          required: false
          description: Lista id oddziałów z których punkty mają zostać pobrane
          schema:
            type: array
            items:
              type: integer
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/ServicePoint'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /service_point/{servicePointId}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Punkty obsługi
      summary: Lista punktów obsługi
      description: Zwraca listę punktów obsługi
      parameters:
        - in: path
          name: servicePointId
          required: true
          description: Identyfikator punktu obsługi
          schema:
            type: integer
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
        - in: query
          name: keys
          required: false
          description: Lista id kluczy punktu które mają zostać dodatkowo pobrane (m.in. 1 — nazwa, 13 — instrukcja dla klienta)
          schema:
            type: array
            items:
              type: integer
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ServicePoint'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        500:
          $ref: '#/components/responses/ServerError'
  /departments.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Oddziały
      summary: Lista oddziałów
      description: Zwraca listę oddziałów firmy
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Department'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /department/{departmentId}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Oddziały
      summary: Lista oddziałów
      description: Zwraca listę oddziałów firmy
      parameters:
        - in: path
          name: departmentId
          description: Identyfikator oddziału
          required: true
          schema:
            type: integer
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Department'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        500:
          $ref: '#/components/responses/ServerError'
  /offer/{offerId}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Oferta
      summary: Lista aut oferty
      description: Zwraca listę aut oferty
      parameters:
        - in: path
          name: offerId
          required: true
          description: Identyfikator auta oferty
          schema:
            type: integer
        - in: query
          name: keys
          required: false
          description: Lista id kluczy oferty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: servicePoints
          required: false
          description: >
            Lista id punktów obsługi. W połączeniu z onlyAvailableAtLocation=true ogranicza
            sprawdzanie dostępności do pojazdów z oddziału tych punktów.
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: onlyAvailableAtLocation
          required: false
          description: >
            Gdy true, pole available sprawdza wolny pojazd nie tylko w terminie, ale też
            w oddziale punktów z servicePoints[]. Wymaga servicePoints[], pickupDate i returnDate.
          schema:
            type: boolean
            default: false
        - in: query
          name: promoCode
          required: false
          description: Kod promocyjny
          schema:
            type: string
        - in: query
          name: pickupDate
          required: false
          description: Data podstawienia
          schema:
            type: string
        - in: query
          name: returnDate
          required: false
          description: Data zwrotu
          schema:
            type: string
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Offer'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        500:
          $ref: '#/components/responses/ServerError'
  /offers.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Oferta
      summary: Lista aut oferty
      description: Zwraca listę aut oferty
      parameters:
        - in: query
          name: keys
          required: false
          description: Lista id kluczy oferty które mają zostać dodatkowo pobrane
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: servicePoints
          required: false
          description: >
            Lista id punktów obsługi. Filtruje oferty przypisane do punktu w konfiguracji oferty
            (puste jeśli bez ograniczenia). W połączeniu z onlyAvailableAtLocation=true ogranicza
            też sprawdzanie dostępności do pojazdów z oddziału tych punktów.
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: priceSegment
          required: false
          description: Lista id segmentów cenowych z których oferty mają zostać pobrane (puste jeśli bez ograniczenia)
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: excludeSegment
          required: false
          description: Lista id segmentów cenowych do wykluczenia z wyników
          schema:
            type: array
            items:
              type: integer
        - in: query
          name: shortTerm
          required: false
          description: Warunek pobierania ofert krótkoterminych
          schema:
            type: boolean
        - in: query
          name: subscription
          required: false
          description: Warunek pobierania ofert abonamentowych
          schema:
            type: boolean
        - in: query
          name: longTerm
          required: false
          description: Warunek pobierania ofert długoterminowych
          schema:
            type: boolean
        - in: query
          name: searchWith
          required: false
          description: Warunki pobierania ofert w postaci mapy kluczy i oczekiwanych wartości
          schema:
            type: array
            items:
              $ref: '#/components/schemas/KeyValueSearch'
        - in: query
          name: onlyAvailable
          required: false
          description: >
            Tylko wolne pojazdy w terminie. Gdy true, wymagane są pickupDate oraz returnDate
            — bez dat API zwraca HTTP 400.
          schema:
            type: boolean
            default: false
        - in: query
          name: onlyAvailableAtLocation
          required: false
          description: >
            Gdy true, pole available i filtr onlyAvailable sprawdzają wolny pojazd nie tylko
            w terminie (pickupDate, returnDate), ale też w oddziale punktów z servicePoints[].
            Wymaga servicePoints[] oraz pickupDate i returnDate. Domyślnie false — dostępność
            liczona globalnie w firmie (kompatybilność wsteczna).
          schema:
            type: boolean
            default: false
        - in: query
          name: markUnavailable
          required: false
          description: >
            Legacy — dostępność (available) jest liczona automatycznie gdy podane są pickupDate
            i returnDate. Parametr pozostawiony dla kompatybilności wstecznej.
          schema:
            type: boolean
            default: false
        - in: query
          name: pickupDate
          required: false
          description: Data podstawienia (wymagana do wyliczenia available i mileageLimit; wymagana przy onlyAvailable=true)
          schema:
            type: string
        - in: query
          name: returnDate
          required: false
          description: Data zwrotu (wymagana przy onlyAvailable=true)
          schema:
            type: string
        - in: query
          name: order
          required: false
          description: Typ sortowania (wartość tekstowa)
          schema:
            type: string
            default: price_asc
            enum: [ default, price_asc, price_desc, name_asc, name_desc ]
        - in: query
          name: longTermKalukator
          required: false
          description: >
            Włącza tryb kalkulatora długoterminowego oferty (literówka historyczna w nazwie parametru).
            Wymaga też okresLongTerm oraz limitLongTerm.
          schema:
            type: boolean
        - in: query
          name: okresLongTerm
          required: false
          description: Liczba miesięcy dla longTermKalukator
          schema:
            type: integer
        - in: query
          name: limitLongTerm
          required: false
          description: Miesięczny limit km dla longTermKalukator
          schema:
            type: integer
        - in: query
          name: perPage
          required: false
          description: Ilość elementów na stronie
          schema:
            type: integer
            default: 10
        - in: query
          name: page
          required: false
          description: Nr strony (numerowane od 0)
          schema:
            type: integer
            default: 0
        - in: query
          name: promoCode
          required: false
          description: Kod promocyjny
          schema:
            type: string
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Offer'
        400:
          description: >
            onlyAvailable=true bez pickupDate/returnDate. Body: { success: false, error: "..." }.
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'
  /offer_keys.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Oferta
      summary: Lista kluczy oferty
      description: Zwraca listę kluczy oferty
      parameters:
        - in: query
          name: lang
          required: false
          description: Język pobieranych danych
          schema:
            type: string
            default: pl
            description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Key'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        500:
          $ref: '#/components/responses/ServerError'

  /verification_promocode.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Rezerwacje
      summary: Weryfikacja kodu promocyjnego
      description: Sprawdza poprawność kodu promocyjnego w podanej dacie
      parameters:
        - in: query
          name: kodProm
          required: true
          description: Kod promocyjny
          schema:
            type: string
        - in: query
          name: dataStart
          required: true
          description: Data sprawdzenia (format YYYY-MM-DD)
          schema:
            type: string
      responses:
        200:
          description: >
            Zawsze HTTP 200 przy poprawnym wywołaniu. Przy błędnym/nieaktywnym kodzie
            lub braku parametrów: success="false", kod=null (success jest stringiem).
          content:
            application/json:
              schema:
                type: object
                properties:
                  success:
                    type: string
                    description: '"true" albo "false" (string, nie boolean)'
                    enum: [ 'true', 'false' ]
                  kod:
                    type: object
                    nullable: true
                    description: Dane kodu gdy success="true"; null gdy niepoprawny
                    properties:
                      kod:
                        type: string
                      wazny_od:
                        type: string
                      wazny_do:
                        type: string
                      obnizka:
                        type: number
                      od_cena_dodatkow:
                        type: integer
                      od_cena_akcesoria:
                        type: integer
                      od_cena_dobowa:
                        type: integer
                      od_cena_podstawienie:
                        type: integer
                      od_cena_zwrot:
                        type: integer
                      typ:
                        type: integer
        401:
          $ref: '#/components/responses/UnauthorizedError'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /car_id_all.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Flota
      summary: Lista identyfikatorów pojazdów floty
      description: Zwraca listę pojazdów z magazynu (id i identyfikator)
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  type: object
                  properties:
                    id:
                      type: integer
                      description: Id pojazdu
                    identyfikator:
                      type: string
                      description: Publiczny identyfikator pojazdu
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /fleet.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Flota
      summary: Pobranie listy pojazdów floty
      description: |
        Zwraca podstawowe dane wszystkich aktywnych pojazdów we flocie firmy.
        Pole `status` to status magazynowy pojazdu i nie zmienia się przez blokadę grafiku.
        Trwającą blokadę opisuje `activeBlockade`.
      parameters:
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/FleetVehicle'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /fleet/{identyfikator}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Flota
      summary: Pobranie danych pojedynczego pojazdu floty
      description: |
        Zwraca podstawowe dane pojazdu na podstawie publicznego identyfikatora.
        Pole `status` to status magazynowy. Trwającą blokadę opisuje `activeBlockade`.
      parameters:
        - in: path
          name: identyfikator
          required: true
          description: Publiczny identyfikator pojazdu
          schema:
            type: string
        - in: query
          name: lang
          required: false
          description: Język z tabeli jezyki_do_obslugi — kod (kolumna `kod`) lub numeryczne id. Domyślnie pl.
          schema:
            type: string
            default: pl
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/FleetVehicle'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /car_reservations_services_short.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Flota
      summary: Rezerwacje krótkoterminowe i serwisy pojazdów (zakres dat)
      description: Zwraca rezerwacje krótkoterminowe oraz serwisy dla wskazanych pojazdów w podanym zakresie dat.
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ id_flot, data_od, data_do ]
              properties:
                id_flot:
                  type: array
                  description: Lista publicznych identyfikatorów pojazdów
                  items:
                    type: string
                data_od:
                  type: string
                  description: Data początkowa zakresu (YYYY-MM-DD)
                data_do:
                  type: string
                  description: Data końcowa zakresu (YYYY-MM-DD)
                status_flag:
                  type: boolean
                  nullable: true
                  description: Gdy ustawione, pomija rezerwacje anulowane (status id 10)
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/CarReservationsServicesShort'
        400:
          description: Brak wymaganych parametrów
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /car_reservations_services/{identyfikator}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Flota
      summary: Rezerwacje i serwisy pojazdu
      description: Zwraca historię rezerwacji oraz serwisów pojazdu na podstawie publicznego identyfikatora.
      parameters:
        - in: path
          name: identyfikator
          required: true
          description: Publiczny identyfikator pojazdu
          schema:
            type: string
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/CarReservationsServices'
        400:
          description: Brak identyfikatora pojazdu
        401:
          $ref: '#/components/responses/UnauthorizedError'
        402:
          description: Nie odnaleziono pojazdu
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /car_alert_fast_speed_satis.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Oferta
      summary: Alert przekroczenia prędkości (Satis)
      description: Rejestruje alert przekroczenia prędkości dla pojazdu
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ dataWykroczenia, predkosc, nrRejestracyjny ]
              properties:
                dataWykroczenia:
                  type: string
                predkosc:
                  type: number
                nrRejestracyjny:
                  type: string
      responses:
        200:
          description: OK
        401:
          $ref: '#/components/responses/UnauthorizedError'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /car_alert_fast_speed_geonavi.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Oferta
      summary: Alert przekroczenia prędkości (Geonavi)
      description: Rejestruje alert przekroczenia prędkości dla pojazdu (integracja Geonavi)
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ dataWykroczenia, predkosc, nrRejestracyjny ]
              properties:
                dataWykroczenia:
                  type: string
                predkosc:
                  type: number
                nrRejestracyjny:
                  type: string
      responses:
        200:
          description: OK
        401:
          $ref: '#/components/responses/UnauthorizedError'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /raport_aut.json:
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Oferta
      summary: Raport pojazdów
      description: Zwraca raport stanu floty na wskazaną datę
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ dataRaportu ]
              properties:
                dataRaportu:
                  type: string
                  description: Data raportu
      responses:
        200:
          description: OK
        400:
          description: Brak wymaganego pola dataRaportu
        401:
          $ref: '#/components/responses/UnauthorizedError'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
  /vehicle_blockades/{identyfikator}.json:
    get:
      security:
        - bearerAuth: [ ]
      tags:
        - Blokady pojazdów
      summary: Lista blokad pojazdu
      description: |
        Zwraca blokady wskazanego pojazdu (w tym relokacje). Pojazd jest identyfikowany publicznym identyfikatorem z `/fleet.json`.
      parameters:
        - in: path
          name: identyfikator
          required: true
          description: Publiczny identyfikator pojazdu
          schema:
            type: string
      responses:
        200:
          description: OK
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/VehicleBlockade'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
    post:
      security:
        - bearerAuth: [ ]
      tags:
        - Blokady pojazdów
      summary: Założenie blokady pojazdu
      description: |
        Zakłada blokadę w podanym zakresie dat. Powód (np. „przegląd”, „naprawa”) jest zapisywany jako nazwa blokady widoczna na grafiku.
        Pole `type` ustawia rodzaj blokady tak jak w panelu: `normal` (zwykła), `service` (serwisowa, automatycznie przedłużana o 10 minut) albo `regional` (regionalna, automatycznie przedłużana o 10 minut; tylko gdy firma ma włączoną blokadę regionalną).
        Dla `service` i `regional` blokada dostaje status aktywny, a data końcowa jest zapisywana jako data pierwotna.
        Automat zatrzymuje się tuż przed odbiorem rezerwacji blokującej pojazd i zapisuje tę rezerwację w `reservationConflict`.

        Blokada nie jest zakładana, gdy pokrywa się z rezerwacją o statusie blokującym auto (`statusy_rezerwacji.blokuje_auto = 1`).
        W takiej sytuacji API zwraca HTTP 409 i listę kolidujących rezerwacji. Pokrycie jest liczone tak samo jak przy zakładaniu blokady w panelu
        (wspólna chwila na styku zakresów też jest kolizją). Rezerwacje anulowane i inne statusy, które nie blokują auta, nie przeszkadzają w założeniu blokady.
        To samo żądanie zwraca HTTP 409 z listą blokad, gdy zakres pokrywa się z już istniejącą blokadą tego pojazdu.
      parameters:
        - in: path
          name: identyfikator
          required: true
          description: Publiczny identyfikator pojazdu
          schema:
            type: string
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [ dateStart, dateEnd, reason, type ]
              properties:
                dateStart:
                  type: string
                  description: Początek blokady. Format `RRRR-MM-DD HH:MM`, `RRRR-MM-DD HH:MM:SS` albo sam dzień `RRRR-MM-DD` (od 00:00:00).
                  example: '2026-10-10 08:00'
                dateEnd:
                  type: string
                  description: Koniec blokady. Format jak dateStart. Sam dzień oznacza 23:59:59.
                  example: '2026-10-12 18:00'
                reason:
                  type: string
                  maxLength: 45
                  description: Krótki powód blokady, np. przegląd albo naprawa
                  example: przegląd
                type:
                  type: string
                  description: |
                    Rodzaj blokady. `normal` — zwykła, `service` — serwisowa (automatycznie przedłużana), `regional` — regionalna (automatycznie przedłużana).
                    Dopuszczalne są też wartości z panelu: `1` (serwisowa) i `2` (regionalna).
                  enum: [ normal, service, regional ]
                  example: service
      responses:
        201:
          description: Blokada została założona
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VehicleBlockade'
        400:
          description: Niepoprawne dane (powód, rodzaj blokady, daty albo treść JSON)
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VehicleBlockadeError'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
        409:
          description: Blokada pokrywa się z rezerwacją blokującą auto albo z inną blokadą tego pojazdu
          content:
            application/json:
              schema:
                oneOf:
                  - $ref: '#/components/schemas/VehicleBlockadeReservationConflict'
                  - $ref: '#/components/schemas/VehicleBlockadeOverlapConflict'
  /vehicle_blockade/{id}.json:
    put:
      security:
        - bearerAuth: [ ]
      tags:
        - Blokady pojazdów
      summary: Zmiana terminu lub powodu blokady
      description: |
        Przyjmuje `dateStart`, `dateEnd` i `reason`. Każde pole jest opcjonalne, ale trzeba podać przynajmniej jedno.
        Data końcowa może być wcześniejsza niż obecna, więc blokadę da się skrócić i przesunąć jej początek.
        Inne pola w treści żądania zwracają HTTP 400 i nic nie jest zapisywane.
        Zmiana terminu jest odrzucana, gdy nowy zakres pokrywa się z rezerwacją blokującą auto albo z inną blokadą tego pojazdu.
      parameters:
        - in: path
          name: id
          required: true
          description: Id blokady zwrócone przy założeniu albo na liście blokad
          schema:
            type: integer
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                dateStart:
                  type: string
                  description: Nowy początek. Format `RRRR-MM-DD HH:MM`, `RRRR-MM-DD HH:MM:SS` albo sam dzień `RRRR-MM-DD` (od 00:00:00). Pominięte pole zostawia dotychczasowy początek.
                  example: '2026-10-10 08:00'
                dateEnd:
                  type: string
                  description: Nowy koniec. Format jak dateStart. Sam dzień oznacza 23:59:59. Może być wcześniejszy niż obecny koniec.
                  example: '2026-10-15 18:00'
                reason:
                  type: string
                  maxLength: 45
                  description: Nowy powód blokady. Pominięte pole zostawia dotychczasowy powód.
                  example: naprawa
      responses:
        200:
          description: Blokada została zmieniona
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VehicleBlockade'
        400:
          description: Niepoprawne daty, pusty powód, nieznane pole albo treść JSON
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VehicleBlockadeError'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
        409:
          description: Nowy termin pokrywa się z rezerwacją blokującą auto albo z inną blokadą tego pojazdu
          content:
            application/json:
              schema:
                oneOf:
                  - $ref: '#/components/schemas/VehicleBlockadeReservationConflict'
                  - $ref: '#/components/schemas/VehicleBlockadeOverlapConflict'
    delete:
      security:
        - bearerAuth: [ ]
      tags:
        - Blokady pojazdów
      summary: Usunięcie blokady
      description: Usuwa blokadę po jej id. Rezerwacje pojazdu pozostają bez zmian.
      parameters:
        - in: path
          name: id
          required: true
          description: Id blokady
          schema:
            type: integer
      responses:
        204:
          description: Blokada została usunięta
        400:
          description: Nieprawidłowe id blokady
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/VehicleBlockadeError'
        401:
          $ref: '#/components/responses/UnauthorizedError'
        404:
          $ref: '#/components/responses/NotFound'
        405:
          $ref: '#/components/responses/MethodNotAllowed'
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
  responses:
    NotFound:
      description: 'Nie znaleziono zasobu'
    UnauthorizedError:
      description: 'Token API nie został wprowadzony lub jest błędny'
    ServerError:
      description: 'Błąd wewnętrzny po stronie serwera'
  schemas:
    Language:
      type: object
      properties:
        id:
          type: integer
          description: Id języka z tabeli jezyki_do_obslugi
        name:
          type: string
          description: Nazwa języka
        code:
          type: string
          description: Kod ISO (kolumna kod)
        active:
          type: integer
          description: 1 — język dostępny w systemie, 0 — ukryty
        default:
          type: boolean
          description: true — domyślny język rezerwacji firmy
    FleetVehicle:
      type: object
      properties:
        id:
          type: integer
          description: Id pojazdu
        identyfikator:
          type: string
          description: Publiczny identyfikator pojazdu
        nazwa:
          type: string
          nullable: true
          description: Nazwa pojazdu
        wersja_nadwozia:
          type: string
          nullable: true
          description: Wersja nadwozia
        status:
          type: string
          nullable: true
          description: Status magazynowy pojazdu. Nie opisuje dostępności w grafiku.
        activeBlockade:
          nullable: true
          description: Blokada obejmująca bieżącą chwilę. Puste, gdy pojazd nie jest teraz zablokowany.
          allOf:
            - $ref: '#/components/schemas/FleetActiveBlockade'
        numer_rejestracyjny:
          type: string
          nullable: true
          description: Numer rejestracyjny
        numer_vin:
          type: string
          nullable: true
          description: Numer VIN
        data_rejestracji:
          type: string
          nullable: true
          description: Data rejestracji
        aktualny_przebieg:
          type: string
          nullable: true
          description: Aktualny przebieg
        rok_produkcji:
          type: string
          nullable: true
          description: Rok produkcji
        nastepna_wymiana_oleju_km:
          type: string
          nullable: true
          description: Następna wymiana oleju (km)
        nastepna_wymiana_oleju_data:
          type: string
          nullable: true
          description: Następna wymiana oleju (data)
        ubezpieczenie_oc_wazne_do:
          type: string
          nullable: true
          description: Ubezpieczenie OC ważne do
        przeglad_techniczny_wazny_do:
          type: string
          nullable: true
          description: Przegląd techniczny podstawowy ważny do
        cennik:
          type: string
          nullable: true
          description: Nazwa przypisanego cennika
    VehicleBlockade:
      type: object
      properties:
        id:
          type: integer
          description: Id blokady
        vehicleId:
          type: integer
          description: Id pojazdu
        identifier:
          type: string
          description: Publiczny identyfikator pojazdu
        reason:
          type: string
          nullable: true
          description: Powód blokady
        dateStart:
          type: string
          description: Początek blokady
        dateEnd:
          type: string
          description: Koniec blokady
        createdAt:
          type: string
          nullable: true
          description: Data utworzenia blokady
        relocation:
          type: boolean
          description: Informacja czy blokada jest relokacją
        type:
          type: string
          description: Rodzaj blokady — normal (zwykła), service (serwisowa) albo regional (regionalna)
          enum: [ normal, service, regional ]
        reservationConflict:
          nullable: true
          description: Rezerwacja, przed którą automatyczne przedłużenie zostało zatrzymane. Puste, gdy blokada nie została zatrzymana.
          allOf:
            - $ref: '#/components/schemas/VehicleBlockadeReservationRef'
    VehicleBlockadeError:
      type: object
      properties:
        error:
          type: string
          description: Kod błędu
        message:
          type: string
          description: Opis błędu
    VehicleBlockadeReservationConflict:
      type: object
      properties:
        error:
          type: string
          description: Zawsze `reservation_conflict`
          example: reservation_conflict
        message:
          type: string
          description: Opis kolizji z numerem rezerwacji
        reservations:
          type: array
          description: Rezerwacje, z którymi blokada się pokrywa
          items:
            type: object
            properties:
              id:
                type: integer
                description: Id rezerwacji
              number:
                type: string
                description: Numer rezerwacji
              dateStart:
                type: string
                description: Data odbioru
              dateEnd:
                type: string
                description: Data zwrotu
              status:
                type: string
                description: Nazwa statusu rezerwacji
    VehicleBlockadeReservationRef:
      type: object
      properties:
        id:
          type: integer
          description: Id rezerwacji
        number:
          type: string
          description: Numer rezerwacji
        dateStart:
          type: string
          description: Data odbioru
        dateEnd:
          type: string
          description: Data zwrotu
        status:
          type: string
          description: Nazwa statusu rezerwacji
    VehicleBlockadeOverlapConflict:
      type: object
      properties:
        error:
          type: string
          description: Zawsze `blockade_conflict`
          example: blockade_conflict
        message:
          type: string
          description: Opis kolizji z id istniejącej blokady
        blockades:
          type: array
          description: Istniejące blokady, z którymi zakres się pokrywa
          items:
            $ref: '#/components/schemas/FleetActiveBlockade'
    FleetActiveBlockade:
      type: object
      properties:
        id:
          type: integer
          description: Id blokady
        reason:
          type: string
          nullable: true
          description: Powód blokady
        dateStart:
          type: string
          description: Początek blokady
        dateEnd:
          type: string
          description: Koniec blokady
        type:
          type: string
          description: Rodzaj blokady
          enum: [ normal, service, regional ]
    ReservationChargeSummary:
      type: object
      description: Podsumowanie należności za opłaty rezerwacji (zgodne z widokiem płatności w systemie)
      properties:
        amountDue:
          type: number
          description: Kwota należności
        totalPaid:
          type: number
          description: Wpłacono łącznie
        remainingToPay:
          type: number
          description: Do zapłaty pozostało
        paidOut:
          type: number
          description: Wypłacono
        balance:
          type: number
          description: Saldo
    CarReservationsServices:
      type: object
      properties:
        id_car:
          type: integer
          description: Id pojazdu
        aktualny_przebieg:
          type: string
          nullable: true
          description: Aktualny przebieg pojazdu
        rezerwacje:
          type: array
          items:
            type: object
            properties:
              status_rezerwacji:
                type: string
                description: Status rezerwacji
              nr_rezerwacji:
                type: string
                description: Numer rezerwacji
              odbior_data:
                type: string
                description: Data odbioru
              zwrot_data:
                type: string
                description: Data zwrotu
              cena_laczna:
                type: number
                nullable: true
                description: Cena wynajmu
              przebieg_w_rezerwacji:
                type: number
                nullable: true
                description: Przebieg w rezerwacji
        serwisy:
          type: array
          items:
            type: object
            properties:
              id_serwisu:
                type: integer
                description: Id serwisu floty
              nazwa_serwisu:
                type: string
                description: Nazwa serwisu
              data_serwisu:
                type: string
                description: Data serwisu
              cena_serwisu:
                type: number
                nullable: true
                description: Cena serwisu (brutto)
    CarReservationsServicesShort:
      type: object
      properties:
        id_car:
          type: integer
          description: Id pojazdu
        aktualny_przebieg:
          type: string
          nullable: true
          description: Aktualny przebieg pojazdu
        rezerwacje:
          type: array
          items:
            type: object
            properties:
              status_rezerwacji:
                type: string
                description: Status rezerwacji
              id_rez:
                type: integer
                description: Id rezerwacji
              odbior_data:
                type: string
                description: Data odbioru
              zwrot_data:
                type: string
                description: Data zwrotu
              cena_laczna:
                type: number
                nullable: true
                description: Cena wynajmu
              przebieg_w_rezerwacji:
                type: number
                nullable: true
                description: Przebieg w rezerwacji
              oplaty_przebieg:
                type: number
                nullable: true
                description: Opłaty za przebieg
              kwota_naleznosci:
                type: number
                description: Kwota należności
              wplacono_lacznie:
                type: number
                description: Wpłacono łącznie
              do_zaplaty_pozostalo:
                type: number
                description: Do zapłaty pozostało
              wyplacono:
                type: number
                description: Wypłacono
              saldo:
                type: number
                description: Saldo
        serwisy:
          type: array
          items:
            type: object
            properties:
              id_serwisu:
                type: integer
                description: Id serwisu floty
              nazwa_serwisu:
                type: string
                description: Nazwa serwisu
              data_serwisu:
                type: string
                description: Data serwisu
              cena_serwisu:
                type: number
                nullable: true
                description: Cena serwisu (brutto)
    ReservationCreateRequest:
      type: object
      required: [ clientKeys, offerId, pickUpPoint, pickUpDate, returnPoint, returnDate ]
      properties:
        clientKeys:
          type: array
          items:
            $ref: '#/components/schemas/KeyValue'
        offerId:
          type: integer
        pickUpPoint:
          type: integer
        pickUpDate:
          type: string
          description: Data odbioru. Format RRRR-MM-DD GG:MM lub RRRR-MM-DD GG:MM:SS.
        returnPoint:
          type: integer
        returnDate:
          type: string
          description: Data zwrotu. Format RRRR-MM-DD GG:MM lub RRRR-MM-DD GG:MM:SS.
        pickUpAddress:
          type: string
        returnAddress:
          type: string
        clientId:
          type: integer
        clientType:
          type: integer
          default: 0
        fillFromKRS:
          type: boolean
          default: false
        nip:
          type: string
          description: NIP do uzupełnienia danych z KRS (gdy fillFromKRS=true)
        longTerm:
          type: boolean
          default: false
        calculateLongTerm:
          type: boolean
          description: Kalkulacja wynajmu długoterminowego
        iloscMiesiecy:
          type: integer
        ustalonyLimitKm:
          type: integer
        dailyPrice:
          type: number
        pickUpPrice:
          type: number
        returnPrice:
          type: number
        ocRent:
          type: boolean
          default: false
        comment:
          type: string
        mileageLimit:
          type: boolean
          default: false
        promoCode:
          type: string
        addons:
          type: array
          items:
            type: integer
        accessories:
          type: array
          description: >
            Ilość można podać jako `quantity` (zalecane) albo `ilosc` (alias).
          items:
            type: object
            properties:
              id:
                type: integer
              quantity:
                type: integer
                description: Ilość (preferowane)
              ilosc:
                type: integer
                description: Alias dla quantity
        tryAssignVehicle:
          type: boolean
          default: false
        flightNo:
          type: string
        pickupCode:
          type: string
        paymentMethod:
          type: integer
          description: >
            Id z GET /payment_types.json. Link w paymentUrl powstaje dla Przelewy24, PayU, TPay
            oraz metody, której nazwa to viva.com za wynajem (nie POS i nie kryptowaluty).
            Id tej metody zależy od instalacji i trzeba je wziąć z payment_types.
        language:
          type: string
          description: Język rezerwacji — id z jezyki_do_obslugi lub kod (np. pl, en, de). Opcjonalne; gdy brak, używany jest domyślny język rezerwacji firmy (`domyslny_jezyk_rezerwacji`).
        clientPassword:
          type: string
        advance:
          type: boolean
          default: false
        statusRez:
          type: integer
          description: Wymuszony status rezerwacji
        tworzacyAgentAi:
          type: boolean
        currencyId:
          type: integer
          default: 1
          description: Id waluty z GET /currencies.json, odczytywane z JSON. EUR = 9, PLN = 1. Może być też przekazane jako form-data.
        paymentGroup:
          type: integer
          description: Id grupy TPay; może być przekazane w POST form-data zamiast JSON
    Reservation:
      type: object
      properties:
        id:
          type: integer
          description: Id rezerwacji
        number:
          type: string
          description: Numer rezerwacji
        identifier:
          type: string
          nullable: true
          description: Publiczny identyfikator rezerwacji (pole identyfikator)
        createdAt:
          type: string
          nullable: true
          description: Data utworzenia rezerwacji jako tekst YYYY-mm-dd H:i:s
        status:
          type: object
          properties:
            name:
              type: string
              description: Nazwa statusu
            blocks:
              type: boolean
              description: Informacja czy status blokuje auto
            ending:
              type: boolean
              description: Informacja czy status jest końcowy
            cancel:
              type: boolean
              description: Informacja czy status jest anumowaniem
            received:
              type: boolean
              description: Informacja czy status oznacza że auto jest już odebrane
        pickUp:
          type: object
          properties:
            address:
              type: string
              nullable: true
              description: Własny adres, null jeśli brak
            date:
              $ref: '#/components/schemas/PhpDateTime'
            point:
              type: object
              properties:
                id:
                  type: integer
                  description: Id punktu obsługi
                name:
                  type: string
                  description: Nazwa punktu obsługi
        return:
          type: object
          properties:
            address:
              type: string
              nullable: true
              description: Własny adres, null jeśli brak
            date:
              $ref: '#/components/schemas/PhpDateTime'
            point:
              type: object
              properties:
                id:
                  type: integer
                  description: Id punktu obsługi
                name:
                  type: string
                  description: Nazwa punktu obsługi
        mileageLimit:
          type: object
          properties:
            enabled:
              type: boolean
              description: Informacja czy w rezerwacji włączony jest limit km
            dailyAmount:
              type: integer
              description: Dobowy/miesięczny limit kilometrów
            totalAmount:
              type: integer
              description: Łączny limit kilometrów
            fee:
              type: number
              description: Opłata za dodatkowy kilometr
        longTerm:
          type: boolean
          description: Informacja czy wynajem jest długoterminowy
        assistance:
          type: boolean
          description: Informacja czy wynajem jest assistance
        caseNo:
          type: string
          nullable: true
          description: Nr sprawy
        pickupCode:
          type: string
          nullable: true
          description: Kod odbioru
        currency:
          type: string
          description: Waluta rezerwacji
        language:
          type: string
          description: Język rezerwacji
        pickupWorkerId:
          type: integer
          nullable: true
          description: Id pracownika wydającego auto (pracownik_odbior). null gdy nieprzypisany.
        returnWorkerId:
          type: integer
          nullable: true
          description: Id pracownika przyjmującego zwrot (pracownik_zwrot). null gdy nieprzypisany.
        employees:
          type: object
          description: >
            Słownik pracowników powiązanych z rezerwacją (klucz = id użytkownika jako string → imię i nazwisko).
            Zawiera wpisy dla pickupWorkerId oraz returnWorkerId. Pusty obiekt, gdy brak przypisań.
          additionalProperties:
            type: object
            properties:
              name:
                type: string
                description: Imię
              surname:
                type: string
                description: Nazwisko
        accountManager:
          type: object
          nullable: true
          properties:
            name:
              type: string
              description: Imię
            surname:
              type: string
              description: Nazwisko
            email:
              type: string
              description: Adres email
            phone:
              type: string
              description: Nr telefonu
        comment:
          type: string
          nullable: true
          description: Komentarz klienta
        payment:
          type: object
          properties:
            accountingDocument:
              type: string
              nullable: true
              description: Typ dokumentu księgowego
            paid:
              type: boolean
              description: Informacja czy rezerwacja jest opłacona
            deposit:
              type: object
              properties:
                type:
                  type: string
                  description: Typ wpłaconej kaucji
                total:
                  type: number
                  description: Łączna kwota depozytu do zapłaty
                paid:
                  type: number
                  description: Łączna wpłaconego depozytu
            fee:
              type: object
              properties:
                type:
                  type: string
                  description: Sposób płatności
                total:
                  type: number
                  description: Łączna kwota do zapłaty (bez depozytu)
                paid:
                  type: number
                  description: Łączna wpłacona kwota (bez depozytu)
            chargeSummary:
              $ref: '#/components/schemas/ReservationChargeSummary'
        addons:
          type: array
          items:
            $ref: '#/components/schemas/Addon'
        accessories:
          type: array
          items:
            $ref: '#/components/schemas/Accessory'
        client:
          $ref: '#/components/schemas/Client'
        drivers:
          type: array
          items:
            $ref: '#/components/schemas/ClientDriver'
        representatives:
          type: array
          items:
            $ref: '#/components/schemas/ClientRepresentative'
        fees:
          type: object
          properties:
            daily:
              type: number
              description: Opłata dobowa
            hourly:
              type: number
              description: Opłata godzinowa
            monthly:
              type: number
              description: Opłata miesięczna
            const:
              type: number
              description: Opłata stała
            pickUp:
              type: number
              description: Opłata podstawienie
            return:
              type: number
              description: Opłata zwrot
            late:
              type: number
              description: Opłata za spóźnienie
            relocation:
              type: number
              description: Opłata za relokację
            tax:
              type: number
              description: Kwota VAT
            taxRate:
              type: number
              description: Stawka VAT
            deposit:
              type: number
              description: Kwota kaucji
            addons:
              type: array
              items:
                type: object
                properties:
                  id:
                    type: integer
                    description: Id dodatku
                  fee:
                    type: number
                    description: Łączna opłata za dodatek
            accessories:
              type: array
              items:
                type: object
                properties:
                  id:
                    type: integer
                    description: Id akcesoria
                  fee:
                    type: number
                    description: Opłata za akcesoria
        offer:
          $ref: '#/components/schemas/Offer'
        fleet:
          type: object
          properties:
            id:
              type: integer
              description: Id auta
            image:
              type: string
              nullable: true
              description: Url grafiki auta
            keys:
              type: array
              description: Dodatkowe klucze informacji
              items:
                $ref: '#/components/schemas/KeyValue'
    ClientRepresentative:
      type: object
      properties:
        id:
          type: integer
          description: Id reprezentanta kierowcy
        name:
          type: string
          description: Imię
        surname:
          type: string
          description: Nazwisko
        phone:
          type: string
          description: Nr telefonu
        identityDocument:
          type: string
          description: Dokument tożsamości
        pesel:
          type: string
          description: Nr PESEL
        drivingLicenseNo:
          type: string
          description: Nr prawo jazdy
        city:
          type: string
          description: Miasto
        address:
          type: string
          description: Adres
        postalCode:
          type: string
          description: Kod pocztowy
    ClientDriver:
      type: object
      properties:
        id:
          type: integer
          description: Id kierowcy
        keys:
          type: array
          description: Dodatkowe klucze informacji
          items:
            $ref: '#/components/schemas/KeyValue'
    Client:
      type: object
      properties:
        id:
          type: integer
          description: Id klienta
        isCompany:
          type: boolean
          description: Informacja czy klient jest firmą
        lastLogin:
          type: string
          nullable: true
          description: Data ostatniego logowania
        ownPrices:
          type: boolean
          description: Informacja czy klient ma zdefiniowany własny cennik
        vip:
          type: boolean
          description: Informacja czy klient ma status VIP
        vipPoints:
          type: integer
          nullable: true
          description: Informacja o ilości punktów VIP klienta
        loyaltyCard:
          type: integer
          nullable: true
          description: Id karty lojalnościowej przypisanej do klienta
        discounts:
          type: object
          description: Rabaty przypisane do klienta
          properties:
            daily:
              type: number
              description: Rabat od ceny dobowe
            pickUp:
              type: number
              description: Rabat od ceny podstawienia
            return:
              type: number
              description: Rabat od ceny zwrotu
            addons:
              type: number
              description: Rabat od ceny dodatków
            accessories:
              type: number
              description: Rabat od ceny akcesoriów
            deposit:
              type: number
              description: Rabat od kaucji
        keys:
          type: array
          description: Dodatkowe klucze informacji
          items:
            $ref: '#/components/schemas/KeyValue'
    Addon:
      type: object
      properties:
        id:
          type: integer
          description: Id dodatku
        name:
          type: string
          description: Nazwa dodatku
        oneTimeFee:
          type: boolean
          description: Informacja czy opłata za dodatek jest jednorazowa
        image:
          type: string
          nullable: true
          description: Adres url grafiki lub null jeśli brak
        description:
          type: string
          nullable: true
          description: Opis dodatku
        names:
          type: object
          description: Wszystkie tłumaczenia nazwy (klucz języka z jezyki_do_obslugi → tekst)
          additionalProperties:
            type: string
        descriptions:
          type: object
          description: Wszystkie tłumaczenia opisu
          additionalProperties:
            type: string
        inalienable:
          type: boolean
          description: Informacja czy dodatek jest niezbywalne (domyślnie wybrane bez możliwości odznaczenia)
        autoSelected:
          type: boolean
          description: Informacja czy dodatek powinno być domyślnie zaznaczone jako wybrane
        monthlyPrice:
          type: number
          description: Koszt miesięczny dodatek
        longTermVisible:
          type: boolean
          description: Definiuje czy dodatek powinno być wyświetlane w wynajmie długoterminowym
        additionalType:
          type: string
          description: Dodatkowy typ dodatek
        deductibleReduction:
          type: number
          description: Zmniejszenie udziału własnego w szkodzie
        isDiscounted:
          type: boolean
          description: Informacja czy jest aktywna przecena
        calculatedPrice:
          type: number
          description: >
            Łączna kwota za cały okres wynajmu.
            Przy oneTimeFee=false: stawka × liczba dni.
            Przy oneTimeFee=true: równa price (opłata jednorazowa, bez mnożenia przez dni).
        discountedCalculatedPrice:
          type: number
          description: >
            Jak calculatedPrice, z uwzględnieniem promoCode.
            Przy oneTimeFee=true: równa priceDiscounted.
        price:
          type: number
          description: >
            Stawka z aktywnego przedziału cennika (prices) dla liczby dni wynajmu.
            Przy oneTimeFee=true — opłata jednorazowa za cały okres.
            Przy oneTimeFee=false — stawka dobowa.
        priceDiscounted:
          type: number
          description: >
            Jak price, z uwzględnieniem promoCode.
        presentation:
          type: object
          properties:
            thirdPartyInsuranceDamage:
              type: string
              nullable: true
            bodyworkDamage:
              type: string
              nullable: true
            tiresRimsDamage:
              type: string
              nullable: true
            glassDamage:
              type: string
              nullable: true
            totalLoss:
              type: string
              nullable: true
            theft:
              type: string
              nullable: true
            replacementCar:
              type: string
              nullable: true
        prices:
          type: array
          description: >
            Pełny cennik progów dodatku. Każdy element to przedział liczby dni (from–to)
            ze stawką price. Pole price w odpowiedzi wybiera przedział pasujący do liczby
            dni z pickupDate/returnDate. calculatedPrice to łączna kwota za okres
            (× dni tylko gdy oneTimeFee=false).
          items:
            type: object
            properties:
              from:
                type: integer
                description: Od dni (włącznie)
              to:
                type: integer
                description: Do dni (włącznie)
              price:
                type: number
                description: Stawka w danym przedziale (dobowa lub jednorazowa — zależy od oneTimeFee)
    Accessory:
      type: object
      properties:
        id:
          type: integer
          description: Id akcesorium
        name:
          type: string
          description: Nazwa akcesoria
        oneTimeFee:
          type: boolean
          description: Informacja czy opłata za akcesorium jest jednorazowa
        penaltyAmount:
          type: number
          description: Wysokość kary za nie zwrócenie akcesoria
        image:
          type: string
          nullable: true
          description: Adres url grafiki lub null jeśli brak
        description:
          type: string
          nullable: true
          description: Opis akcesorium
        names:
          type: object
          description: Wszystkie tłumaczenia nazwy (klucz języka z jezyki_do_obslugi → tekst)
          additionalProperties:
            type: string
        descriptions:
          type: object
          description: Wszystkie tłumaczenia opisu
          additionalProperties:
            type: string
        inalienable:
          type: boolean
          description: Informacja czy akcesorium jest niezbywalne (domyślnie wybrane bez możliwości odznaczenia)
        autoSelected:
          type: boolean
          description: Informacja czy akcesorium powinno być domyślnie zaznaczone jako wybrane
        monthlyPrice:
          type: number
          description: Koszt miesięczny akcesorium
        longTermVisible:
          type: boolean
          description: Definiuje czy akcesorium powinno być wyświetlane w wynajmie długoterminowym
        additionalType:
          type: string
          description: Dodatkowy typ akcesorium
        isDiscounted:
          type: boolean
          description: Informacja czy jest aktywna przecena
        calculatedPrice:
          type: number
          description: >
            Łączna kwota za cały okres wynajmu.
            Przy oneTimeFee=false: stawka × liczba dni.
            Przy oneTimeFee=true: równa price (opłata jednorazowa, bez mnożenia przez dni).
        discountedCalculatedPrice:
          type: number
          description: >
            Jak calculatedPrice, z uwzględnieniem promoCode.
            Przy oneTimeFee=true: równa priceDiscounted.
        price:
          type: number
          description: >
            Stawka z aktywnego przedziału cennika (prices) dla liczby dni wynajmu.
            Przy oneTimeFee=true — opłata jednorazowa za cały okres.
            Przy oneTimeFee=false — stawka dobowa.
        priceDiscounted:
          type: number
          description: >
            Jak price, z uwzględnieniem promoCode.
        prices:
          type: array
          description: >
            Pełny cennik progów akcesorium. Każdy element to przedział liczby dni (from–to)
            ze stawką price. Pole price w odpowiedzi wybiera przedział pasujący do liczby
            dni z pickupDate/returnDate. calculatedPrice to łączna kwota za okres
            (× dni tylko gdy oneTimeFee=false).
          items:
            type: object
            properties:
              from:
                type: integer
                description: Od dni (włącznie)
              to:
                type: integer
                description: Do dni (włącznie)
              price:
                type: number
                description: Stawka w danym przedziale (dobowa lub jednorazowa — zależy od oneTimeFee)
    PriceGroup:
      type: object
      properties:
        id:
          type: integer
          description: Id grupy cenowej
        sellNoLimit:
          type: boolean
          description: Informacja czy grupa cenowa obsługuje sprzedaż bez limitu km
        exceedingLimitFee:
          type: number
          description: Kara za przekroczony kilometr
        monthlyInfo:
          type: object
          properties:
            monthlyPrice:
              type: number
              description: Cena miesięczna
            monthlyPriceNoLimit:
              type: number
              description: Cena miesięczna bez limitu km
            monthlyKmLimit:
              type: integer
              description: Miesięczny limit km
            monthlyExceedingLimitFee:
              type: number
              description: Kara za przekroczenie miesięcznego przebegu
        keys:
          type: array
          description: Dodatkowe klucze informacji
          items:
            $ref: '#/components/schemas/KeyValue'
        names:
          type: object
          description: Wszystkie nazwy segmentu cenowego (klucze to id z tabeli jezyki_do_obslugi)
          additionalProperties:
            type: string
        prices:
          type: object
          properties:
            hourly:
              type: array
              items:
                $ref: '#/components/schemas/PriceGroupPrice'
            daily:
              type: array
              items:
                $ref: '#/components/schemas/PriceGroupPrice'
    PriceGroupPrice:
      type: object
      properties:
        from:
          type: integer
          description: Od dni
        to:
          type: integer
          description: Do dni
        price:
          type: number
          description: Cena
        priceNoLimit:
          type: number
          description: Cena bez limitu
        mileageLimit:
          type: integer
          description: Limit km zakresu
    ServicePoint:
      type: object
      properties:
        id:
          type: integer
          description: Id punktu obsługi
        name:
          type: string
          description: Zlokalizowana nazwa punktu (klucz 1)
          nullable: true
        customerInstruction:
          type: string
          description: Zlokalizowana instrukcja dla klienta (klucz 13)
          nullable: true
        names:
          type: object
          description: Wszystkie tłumaczenia nazwy (klucz języka z jezyki_do_obslugi → tekst)
          additionalProperties:
            type: string
        instructions:
          type: object
          description: Wszystkie tłumaczenia instrukcji dla klienta
          additionalProperties:
            type: string
        department:
          type: integer
          description: Identyfikator oddziału
        marked:
          type: boolean
          description: Informacja czy punkt ma być dodatkowo jest oznaczony
        customAddresses:
          type: boolean
          description: Definiuje czy punkt zezwala na własne adresy podstawienia/zwrotu
        addressRequired:
          type: boolean
          description: Definiuje czy punkt wymaga podania własnego adresu podstawienia/zwrotu
        isAirport:
          type: boolean
          description: Definiuje czy punkt znajduje się na lotnisku
        latitude:
          type: number
          description: Szerokość geograficzna
        longitude:
          type: number
          description: Długość geograficzna
        ownerName:
          type: string
          description: Nazwa właściciela
        ownerPhone:
          type: string
          description: Nr telefonu właściciela
        ownerEmail:
          type: string
          description: Adres email właściciela
        ownerAvatar:
          type: string
          description: Url avataru właściciela
        minDays:
          type: integer
          nullable: true
          description: Minimalna ilość dni wynajmu w punkcie
        maxDays:
          type: integer
          nullable: true
          description: Maksymalna ilość dni wynajmu w punkcie
        keys:
          type: array
          description: Dodatkowe klucze informacji
          items:
            $ref: '#/components/schemas/KeyValue'
    Department:
      type: object
      properties:
        id:
          type: integer
          description: Id oddziału
        city:
          type: string
          description: Nazwa miasta
        address:
          type: string
          description: Adres
          nullable: true
        name:
          type: string
          description: Nazwa oddziału
          nullable: true
        phone:
          type: string
          description: Nr telefonu
          nullable: true
        email:
          type: string
          description: Adres email
          nullable: true
        fbLink:
          type: string
          description: Link do strony na Facebook
          nullable: true
        googleLink:
          type: string
          description: Link do strony na Google
          nullable: true
    KeyValueSearch:
      type: object
      properties:
        id:
          type: integer
          description: Id klucza
        condition:
          type: string
          default: equal
          enum: [ 'equal', 'notEqual', 'contains', 'notContains', 'in' ]
          description: Warunek
        value:
          description: Wartości do sprawdzenia, typ tablicy działa wyłącznie przy warunku ustawionym na 'in'!
          oneOf:
            - type: string
            - type: integer
            - type: array
    Offer:
      type: object
      description: Informacje o aucie z oferty strony
      properties:
        id:
          type: integer
          description: Identyfikator auta oferty
        mark:
          type: string
          description: Marka auta
        model:
          type: string
          description: Model auta
        segment:
          type: string
          description: Nazwa segmentu cenowego w języku określonym parametrem lang
        segmentNames:
          type: object
          description: Wszystkie nazwy segmentu cenowego (klucze to id z tabeli jezyki_do_obslugi)
          additionalProperties:
            type: string
        segmentId:
          type: string
          description: Id segmentu cenowego
        rentable:
          type: boolean
          description: Informacja czy auto może być wynajmowane
        shortTerm:
          type: boolean
          description: Informacja czy auto jest w ofercie krótkoterminowej
        subscription:
          type: boolean
          description: Informacja czy auto jest w ofercie abonamentowej
        longTerm:
          type: boolean
          description: Informacja czy auto jest w ofercie długoterminowej
        available:
          type: boolean
          nullable: true
          description: >
            Informacja czy pojazd jest dostępny w podanym terminie (pickupDate/returnDate).
            null gdy brak dat. Uwzględnia rezerwacje, blokady grafiku i status magazynu.
        minPrice:
          type: number
          description: Minimalna cena dobowa
        maxPrice:
          type: number
          description: Maksymalna cena dobowa
        dailyPrice:
          type: number
          description: Cena dobowa z cennika
        calculatedPrice:
          type: number
          description: Cena wyliczona na podstawie przesłanych dat
        minPriceNoMileageLimit:
          type: number
          description: Minimalna cena dobowa bez limitu
        maxPriceNoMileageLimit:
          type: number
          description: Maksymalna cena dobowa bez limitu
        dailyPriceNoMileageLimit:
          type: number
          description: Cena dobowa z cennika (bez limitu km)
        calculatedPriceNoMileageLimit:
          type: number
          description: Cena bez limitu wyliczona na podstawie przesłanych dat
        isDiscounted:
          type: boolean
          description: Informacja czy jest aktywna przecena
        discountedMinPrice:
          type: number
          description: Minimalna cena dobowa
        discountedMaxPrice:
          type: number
          description: Maksymalna cena dobowa
        discountedCalculatedPrice:
          type: number
          description: Cena wyliczona na podstawie przesłanych dat
        discountedMinPriceNoMileageLimit:
          type: number
          description: Minimalna cena dobowa bez limitu
        discountedMaxPriceNoMileageLimit:
          type: number
          description: Maksymalna cena dobowa bez limitu
        discountedCalculatedPriceNoMileageLimit:
          type: number
          description: Cena bez limitu wyliczona na podstawie przesłanych dat
        deposit:
          type: number
          nullable: true
          description: Kaucja
        mileageLimit:
          type: integer
          nullable: true
          description: >
            Dzienny limit km dla liczby dni z pickupDate/returnDate (logika MileageLimit —
            uwzględnia progi cennika). null gdy brak limitu lub brak dat.
        mileageLimitFee:
          type: number
          nullable: true
          description: Opłata za przekroczenie km
        sellNoMileageLimit:
          type: boolean
          description: Informacja czy można sprzedawać bez limitu km
        isMileageLimit:
          type: boolean
          description: Informacja czy limit km jest włączony w cenniku
        cennik:
          type: object
          description: Pełny cennik segmentu (klucz — id cennika)
          additionalProperties:
            type: object
            properties:
              nazwa:
                type: string
              kaucja:
                type: string
              limitKm:
                type: string
                nullable: true
                description: Statyczny limit km segmentu (klucz cennika 4)
              monthly_price:
                type: number
                nullable: true
              czasy:
                type: array
                description: Progi dobowe cennika
                items:
                  type: object
                  properties:
                    od:
                      type: integer
                    do:
                      type: integer
                    cena:
                      type: number
                    cena_bez_limitu:
                      type: number
                    limit_km:
                      type: integer
                      nullable: true
                      description: Limit km w danym progu dni
                    mileageLimit:
                      type: integer
                      nullable: true
                      description: Jak limit_km (alias)
        days:
          type: integer
          description: Ilość dni
        offerKeys:
          type: array
          description: Dodatkowe klucze informacji
          items:
            $ref: '#/components/schemas/KeyValue'
        gallery:
          type: array
          items:
            $ref: '#/components/schemas/OfferGalleryImage'
        details:
          type: array
          description: Lista szczegółów auta oferty
          items:
            type: string
    OfferGalleryImage:
      type: object
      description: Informacje o grafice
      properties:
        altText:
          type: string
          description: Tekst alternatywny
        default:
          type: boolean
          description: Informacja czy grafika jest domyślną grafiką pojazdu
        cover:
          type: boolean
          description: Informacja czy grafika jest małą okładką pojazdu
        coverBig:
          type: boolean
          description: Informacja czy grafika jest dużą okładką pojazdu
        urls:
          type: array
          description: Lista dostępnych URL wersji grafiki
          items:
            type: object
            properties:
              original:
                type: object
                description: Adresy url oryginalnej grafiki
                properties:
                  webp:
                    type: string
                  standard:
                    type: string
              512:
                type: object
                description: Adresy url grafiki przeskalowanej do szerokości 512px
                properties:
                  webp:
                    type: string
                  standard:
                    type: string
              384:
                type: object
                description: Adresy url grafiki przeskalowanej do szerokości 384px
                properties:
                  webp:
                    type: string
                  standard:
                    type: string
              256:
                type: object
                description: Adresy url grafiki przeskalowanej do szerokości 256px
                properties:
                  webp:
                    type: string
                  standard:
                    type: string
              128:
                type: object
                description: Adresy url grafiki przeskalowanej do szerokości 128px
                properties:
                  webp:
                    type: string
                  standard:
                    type: string
    PhpDateTime:
      type: object
      description: >
        Obiekt daty zwracany przez json_encode dla PHP DateTime.
        Dotyczy pickUp.date i return.date w rezerwacji.
      properties:
        date:
          type: string
          description: Data i czas z mikrosekundami, np. 2026-11-23 20:11:00.000000
          example: "2026-11-23 20:11:00.000000"
        timezone_type:
          type: integer
          description: Typ strefy czasowej PHP. 3 oznacza nazwaną strefę.
          example: 3
        timezone:
          type: string
          description: Nazwa strefy czasowej
          example: Europe/Warsaw
    KeyValue:
      type: object
      description: Wartość klucza
      properties:
        id:
          type: integer
          description: Identyfikator klucza
        value:
          type: string
          description: Wartość klucza
    Key:
      type: object
      description: Klucz
      properties:
        id:
          type: integer
          description: Identyfikator klucza
        name:
          type: string
          description: Nazwa klucza
        type:
          type: string
          description: Typ klucza
          enum: [ 'text', 'email', 'tel', 'number', 'mask', 'date', 'select' ]
        mask:
          type: string
          description: Maska klucza - tylko jeśli type == mask
          nullable: true
        required:
          type: boolean
          description: Informacja czy klucz jest wymagany
        values:
          type: array
          description: Wartości klucza - tylko jeśli type == select
          nullable: true
          items:
            $ref: '#/components/schemas/KeySelectValue'
    CustomerKey:
      type: object
      description: Klucz
      properties:
        id:
          type: integer
          description: Identyfikator klucza
        name:
          type: string
          description: Nazwa klucza
        type:
          type: string
          description: Typ klucza
          enum: [ 'text', 'email', 'tel', 'number', 'mask', 'date', 'select' ]
        mask:
          type: string
          description: Maska klucza - tylko jeśli type == mask
          nullable: true
        onlyForCompanies:
          type: boolean
          description: Informacja czy klucz jest dla klientów indywidualnych (false), firmowych (true) czy wszystkich (null)
          nullable: true
        required:
          type: boolean
          description: Informacja czy klucz jest wymagany
        values:
          type: array
          description: Wartości klucza - tylko jeśli type == select
          nullable: true
          items:
            $ref: '#/components/schemas/KeySelectValue'
    KeySelectValue:
      type: object
      description: Wartość klucza
      properties:
        id:
          type: integer
          description: Identyfikator wartości klucza
        name:
          type: string
          description: Nazwa wartości klucza