import { SOCRATA_API } from './index';
import { fetchEventsJSON } from './utils/api';

function Filters({ data, setFilteredData }) {
  const handleFilter = () => {
    const checkboxes = document.querySelectorAll('.checkbox-btn-label input[type="checkbox"]');
    const selectedValues = [];
    let selectedValuesSet = [];
    let apiURL = SOCRATA_API;

    checkboxes.forEach((checkbox) => {
      if (checkbox.checked) {
        selectedValues.push(checkbox.value);
      }
    });
    let selectedCount = 0;
    selectedValues.forEach((value) => {
      if (value === "socialvolunteer") {
        selectedValuesSet.push("socialservices", "volunteer");
      }
      else if (value ==="recyclingswd") {
        selectedValuesSet.push("swd_home", "swd_advisory_committee", "swd_ecoconsumer", "swd_facilities", "swd_greentools", "swd_recycling_collection_events", "swd_wastemobile");
      }
      else {
        selectedValuesSet.push(value);
      }
    });
    //remove duplicates
    selectedValuesSet = selectedValuesSet.filter(removeDuplicates);
    if (selectedValuesSet.length !== 0) {
      apiURL += " AND (";
    }
    selectedValuesSet.forEach((value) => {
      if(selectedValuesSet.length !== selectedCount) {
        apiURL += value + " = true OR ";
        selectedCount++;
      }
      else {
        apiURL += value + " = true";
      }
    });
    // Remove the last '&' from the URL
    if (apiURL.endsWith(" OR ")) {
      apiURL = apiURL.slice(0, -4);
      apiURL += ")";
    }
    //apiURL = apiURL.slice(0, -4);
    fetchEventsJSON(apiURL)
      .then((response) => response.json())
      .then((res) => {
        const eventMod = res.map((event, i) => {
          const date = new Date(event.start_time);
          return {
            id: i,
            eventDetails: event.event_description_details,
            event: event.event_name,
            link: event.url,
            date: `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`,
          };
        });
        setFilteredData(eventMod);
      }
    );
  }

  const resetFilters = () => {
    const checkboxes = document.querySelectorAll('.checkbox-btn-label input[type="checkbox"]');
    checkboxes.forEach((checkbox) => {
      checkbox.checked = false;
    });
    setFilteredData(data); // Reset to original data
  }

  return (
    <div className="container">
      <div className="kc-form calendar-filters">
        <div className="kc-form-element button clear-button-row">
          <input type="submit" name="Clear" className="clear-button btn btn-secondary" onClick={resetFilters} value="Clear Filters"/>
        </div>
        <div className="kc-form-element checkbox-list">
          <label className="checkbox-btn-label">
            <input type="checkbox" name="healthservices" data-sc-field-name="Checkbox List" value="health" onChange={handleFilter}/>
            Health and safety services
          </label>
          <label className="checkbox-btn-label">
            <input type="checkbox" name="healthtraining" data-sc-field-name="Checkbox List" value="health" onChange={handleFilter}/>
            Health and safety training
          </label>
          <label className="checkbox-btn-label">
            <input type="checkbox" name="environment" data-sc-field-name="Checkbox List" value="environment" onChange={handleFilter}/>
            Yard and Garden
          </label>
          <label className="checkbox-btn-label">
            <input type="checkbox" name="recyclingswd" data-sc-field-name="Checkbox List" value="recyclingswd" onChange={handleFilter}/>
            Waste services
          </label>
          <label className="checkbox-btn-label">
            <input type="checkbox" name="events" data-sc-field-name="Checkbox List" value="events" onChange={handleFilter}/>
            Meetings and forums
          </label>
          <label className="checkbox-btn-label">
            <input type="checkbox" name="socialvolunteer" data-sc-field-name="Checkbox List" value="socialvolunteer" onChange={handleFilter}/>
            Resource fair
          </label>
          <label className="checkbox-btn-label">
            <input type="checkbox" name="closure" data-sc-field-name="Checkbox List" value="closure" onChange={handleFilter}/>
            Holidays/closures
          </label>
        </div>
      </div>
    </div>
  );
}

function removeDuplicates(value, index, array) {
  return array.indexOf(value) === index;
}
export default Filters;
