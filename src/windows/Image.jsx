import WindowControls from '#components/windowControls';
import useWindowStore from '#store/window'
import React from 'react'
import windowWrapper from '#hoc/windowWrapper';

const Image = () => {
    const {windows} = useWindowStore();
    const data = windows.imgfile?.data;

    console.log("Image window data:", data); // Debug log

    if(!data) {
        return (
            <div className="window-container">
                <div id='window-header'>
                    <WindowControls target="imgfile"/>
                    <h2>No Image Selected</h2>
                </div>
                <div className='p-5 bg-white'>
                    <p>No image data available. Please select an image file.</p>
                </div>
            </div>
        );
    }

    const {name, imageUrl, description} = data;

    return (
    <div className="window-container">
        <div id='window-header'>
            <WindowControls target="imgfile"/>
            <h2 className="truncate">{name || "Untitled Image"}</h2>
        </div>

        <div className='p-5 space-y-4 bg-white overflow-y-auto max-h-96'>
            {imageUrl ? (
                <div className='w-full flex justify-center'>
                    <img 
                        src={imageUrl} 
                        alt={name} 
                        className='max-w-full h-auto max-h-80 object-contain rounded-lg shadow-md' 
                    />
                </div>
            ) : (
                <div className="text-center p-8 text-gray-500">
                    <p>No image available</p>
                </div>
            )}

            {Array.isArray(description) && description.length > 0 ? (
                <div className='space-y-2 leading-relaxed text-sm text-gray-700 border-t pt-4'>
                    <h3 className='font-semibold'>Description:</h3>
                    {description.map((item, index) => (
                        <p key={index}>{item}</p>
                    ))}
                </div>
            ) : description ? (
                <div className='leading-relaxed text-sm text-gray-700 border-t pt-4'>
                    <h3 className='font-semibold'>Description:</h3>
                    <p>{description}</p>
                </div>
            ) : null}
        </div>
    </div>
    )
}

const ImageWindow = windowWrapper(Image, 'imgfile');
export default ImageWindow