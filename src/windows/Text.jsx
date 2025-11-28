import WindowControls from '#components/windowControls';
import useWindowStore from '#store/window'
import React from 'react'
import windowWrapper from '#hoc/windowWrapper';

const Text = () => {
    const {windows} = useWindowStore();
    const data = windows.txtfile?.data;

    console.log("Text window data:", data); // Debug log

    if(!data) {
        return (
            <div className="window-container">
                <div id='window-header'>
                    <WindowControls target="txtfile"/>
                    <h2>No File Selected</h2>
                </div>
                <div className='p-5 bg-white'>
                    <p>No file data available. Please select a text file.</p>
                </div>
            </div>
        );
    }

    const {name, image, subtitle, description} = data;

    return (
    <div className="window-container">
        <div id='window-header'>
            <WindowControls target="txtfile"/>
            <h2 className="truncate">{name || "Untitled"}</h2>
        </div>

        <div className='p-5 space-y-6 bg-white overflow-y-auto max-h-96'>
            {image ? (
                <div className='w-full'>
                    <img src={image} alt={name} className='w-full h-auto rounded max-h-48 object-cover' />
                </div>
            ) : null}

            {subtitle ? <h3 className='text-lg font-semibold text-gray-800'>{subtitle}</h3> : null}

            {Array.isArray(description) && description.length > 0 ? (
                <div className='space-y-3 leading-relaxed text-base text-gray-800'>
                    {description.map((item, index) => (
                        <p key={index}>{item}</p>
                    ))}
                </div>
            ) : description ? (
                <div className='leading-relaxed text-base text-gray-800'>
                    <p>{description}</p>
                </div>
            ) : (
                <p className="text-gray-500">No content available.</p>
            )}
        </div>
    </div>
    )
}

const TextWindow = windowWrapper(Text, 'txtfile');
export default TextWindow