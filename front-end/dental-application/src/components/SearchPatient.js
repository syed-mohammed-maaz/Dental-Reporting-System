// "use client"
// import { InputGroup, FormControl, Button } from "react-bootstrap"
// import { Search, X } from "lucide-react"

// /**
//  * SearchPatient component
//  *
//  * @param {Object} props - Component props
//  * @param {string} props.searchTerm - Current search term value
//  * @param {Function} props.setSearchTerm - Function to update search term
//  * @param {string} [props.placeholder="Search by patient ID or email..."] - Placeholder text for search input
//  * @returns {JSX.Element} Search input with clear button
//  */
// const SearchPatient = ({ searchTerm, setSearchTerm, placeholder = "Search by patient ID or email..." }) => {
//   return (
//     <InputGroup className="mb-3">
//       {/* Search icon */}
//       <InputGroup.Text>
//         <Search size={18} />
//       </InputGroup.Text>

//       {/* Search input field */}
//       <FormControl
//         placeholder={placeholder}
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         aria-label="Search patients"
//       />

//       {/* Clear button - only shown when there's text to clear */}
//       {searchTerm && (
//         <Button variant="outline-secondary" onClick={() => setSearchTerm("")} aria-label="Clear search">
//           <X size={18} />
//         </Button>
//       )}
//     </InputGroup>
//   )
// }

// export default SearchPatient

"use client"
import { InputGroup, FormControl, Button } from "react-bootstrap"
import { Search, X } from "lucide-react"

/**
 * SearchPatient component
 *
 * @param {Object} props - Component props
 * @param {string} props.searchTerm - Current search term value
 * @param {Function} props.setSearchTerm - Function to update search term
 * @param {string} [props.placeholder="Search by patient ID or email..."] - Placeholder text for search input
 * @returns {JSX.Element} Search input with clear button
 */
const SearchPatient = ({ searchTerm, setSearchTerm, placeholder = "Search by patient ID or email..." }) => {
  return (
    <InputGroup className="mb-3">
      {/* Search icon */}
      <InputGroup.Text>
        <Search size={18} />
      </InputGroup.Text>

      {/* Search input field */}
      <FormControl
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        aria-label="Search patients"
      />

      {/* Clear button - only shown when there's text to clear */}
      {searchTerm && (
        <Button variant="outline-secondary" onClick={() => setSearchTerm("")} aria-label="Clear search">
          <X size={18} />
        </Button>
      )}
    </InputGroup>
  )
}

export default SearchPatient

