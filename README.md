# Supabase Users Dashboard

A React.js application that connects to Supabase, fetches user records from a PostgreSQL database, and displays them in a responsive table. The project demonstrates how to integrate React with Supabase, retrieve data using the Supabase JavaScript client, and present it in a clean and searchable user interface.

---

##  Features

- Fetch user data from Supabase
- Display records in a responsive table
- Dynamic table columns
- Search users by any field
- Refresh button to reload data
- Loading spinner while fetching data
- Error handling for failed requests
- Responsive design for desktop and mobile
- Uses environment variables for secure API credentials

---

## 🛠️ Technologies Used

- React.js
- Vite
- Supabase
- JavaScript (ES6+)
- HTML5
- CSS3

---

## 📁 Project Structure

```
supabase-users-dashboard/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── UserTable.jsx
│   │   ├── Loading.jsx
│   │   └── ErrorMessage.jsx
│   │
│   ├── services/
│   │   └── supabase.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── package.json
└── README.md
```

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project

```bash
cd supabase-users-dashboard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

---

## ⚙️ Supabase Setup

### Create a new Supabase project.

Create a table named **users** using the SQL Editor.

```sql
create table public.users (
    id bigint generated always as identity primary key,
    full_name text not null,
    email text unique not null,
    phone text,
    city text,
    created_at timestamp with time zone default now()
);
```

Insert sample data.

```sql
insert into public.users (full_name, email, phone, city)
values
('Ali Khan','ali@example.com','03001234567','Lahore'),
('Sara Ahmed','sara@example.com','03111234567','Karachi'),
('Usman Tariq','usman@example.com','03221234567','Islamabad'),
('Ayesha Malik','ayesha@example.com','03331234567','Multan'),
('Hamza Ali','hamza@example.com','03441234567','Faisalabad');
```

Enable Row Level Security.

```sql
alter table public.users
enable row level security;
```

Create a policy to allow read access.

```sql
create policy "Allow public read access"
on public.users
for select
using (true);
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root.

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

---

## ▶️ Running the Project

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

## 📷 Application Features

- Responsive navigation bar
- Search users instantly
- Fetch data from Supabase
- Display user records in a table
- Refresh button
- Loading animation
- Error messages for failed requests
- Responsive layout

---

## 📚 Learning Outcomes

This project helps you learn:

- React component architecture
- React Hooks (`useState`, `useEffect`)
- Connecting React with Supabase
- Fetching data from PostgreSQL
- Using the Supabase JavaScript Client
- Environment variables in Vite
- Handling asynchronous API requests
- Error and loading state management
- Responsive UI development

---

## 🔮 Future Improvements

- Add new users
- Edit user information
- Delete users
- User authentication
- Pagination
- Sorting
- Dark mode
- Export table to CSV
- Real-time updates using Supabase Realtime

---

## 📄 License

This project is created for educational purposes to demonstrate React and Supabase integration for fetching and displaying database records.