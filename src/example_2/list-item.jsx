import Item from "./item.jsx";
export default function ListItem() {
    return (
        <div className="pt-4">
            <div className="container px-lg-5">
                <div className="row gx-lg-5">
                    <Item />
                    <Item />
                    <Item />
                    <Item />
                    <Item />
                    <Item />
                </div>
            </div>
        </div>
    );
}

