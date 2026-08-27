import {useState} from "react";
import {Outlet} from "react-router-dom";

import Header from "../../components/Header/Header";
import Sidebar from "../../components/Sidebar/Sidebar";

import styles from "./AdminLayout.module.css";

const AdminLayout = () => {
    const [search, setSearch] = useState("");

    return (
        <div className={styles.layout}>
            <Header search={search} onSearchChange={setSearch}/>

            <div className={styles.content}>
                <Sidebar/>

                <main className={styles.main}>
                    <Outlet context={{search}}/>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
