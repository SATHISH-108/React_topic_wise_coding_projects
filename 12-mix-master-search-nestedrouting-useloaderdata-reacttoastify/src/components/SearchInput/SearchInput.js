import { Form, useNavigation } from "react-router-dom";
const SearchInput = ({ searchInputName }) => {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  // console.log(navigation);
  return (
    <center>
      <Form>
        <input
          type="search"
          name="search"
          placeholder="Search by name.."
          value={searchInputName}
        />
        <button type="submit">
          {isSubmitting ? "searching..." : "search"}
        </button>
      </Form>
    </center>
  );
};

export default SearchInput;
