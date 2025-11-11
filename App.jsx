import React, { useEffect, useState } from 'react'
import FilterBar from './components/FilterBar'
import CompanyCard from './components/CompanyCard'
import './App.css'

export default function App() {
  const [companies, setCompanies] = useState([])
  const [filtered, setFiltered] = useState([])

  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('')
  const [industry, setIndustry] = useState('')

  useEffect(() => {
    fetch('/companies.json')
      .then((res) => res.json())
      .then((data) => {
        setCompanies(data)
        setFiltered(data)
      })
      .catch((err) => {
        console.error('Error loading data', err)
      })
  }, [])

  useEffect(() => {
    const filteredData = companies.filter((company) => {
      return (
        company.name.toLowerCase().includes(search.toLowerCase()) &&
        (location ? company.location === location : true) &&
        (industry ? company.industry === industry : true)
      )
    })
    setFiltered(filteredData)
  }, [search, location, industry, companies])

  return (
    <div className="App">
      <header>
        <h1>Companies Directory</h1>
        <p className="subtitle">Filter by name, location or industry</p>
      </header>

      <FilterBar
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
        companies={companies}
      />

      <main>
        <div className="company-list">
          {filtered.length === 0 ? (
            <div className="empty">No companies found.</div>
          ) : (
            filtered.map((c) => <CompanyCard key={c.id} company={c} />)
          )}
        </div>
      </main>
    </div>
  )
}
