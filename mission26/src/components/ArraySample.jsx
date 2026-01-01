import PropTypes from "prop-types";

export const ArraySample = (props) => {
    const { items } = props;
    return (
        <div>
            <h2>Item List</h2>
            <ul>
                {items.map((item) => { <li key={item.id}>{item.name}</li> })}
            </ul>
        </div>
    )
};

ArraySample.protoTypes = {
    items: PropTypes.arrayOf(
        PropTypes.shape({
            id: PropTypes.number.isRequired,
            name: PropTypes.string.isRequired,
        })
    ).isRequired,
}
