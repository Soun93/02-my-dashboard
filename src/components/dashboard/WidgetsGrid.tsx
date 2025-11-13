'use client'

import { useAppSelector } from "@/store";
import { SimpleWidget } from "./SimpleWidget";
import { IoCafeOutline, IoCartOutline } from "react-icons/io5";

export const WidgetsGrid = () => {
    const count = useAppSelector(state => state.counter.count);

    return (
        <div className="flex flex-wrap p-2">
            <SimpleWidget 
            // label="Contador"
            // icon={(<IoCartOutline size={60} />)}
            subTitle="Productos agregados"
            href="/dashboard/counter"
            title={count.toString()}/>
        </div>
    );
}